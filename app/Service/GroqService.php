<?php

namespace App\Service;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;

class GroqService
{
    protected string $model;
    protected string $token;

    // global blacklist of sensitive columns
    protected array $restrictedColumns = [
        'password',
        'remember_token',
        'access_token',
        'refresh_token',
        'owner',
        'email_verified_at',
    ];

    public function __construct()
    {
        $this->model = env('GROQ_MODEL', 'llama-3.3-70b-versatile');
        $this->token = env('GROQ_API_KEY');
    }

    public function run(string $prompt): array
    {
        // Step 1: Extract schema dynamically (with restricted columns removed)
        $tables = DB::select("
            SELECT table_name, column_name
            FROM information_schema.columns
            WHERE table_schema = 'public'
            ORDER BY table_name, ordinal_position
        ");

        $schemaText = collect($tables)
            ->groupBy('table_name')
            ->map(function ($cols, $table) {
                $columns = collect($cols)
                    ->pluck('column_name')
                    ->reject(fn($col) => in_array($col, $this->restrictedColumns))
                    ->join(', ');
                return "$table($columns)";
            })
            ->join("\n");

        // Step 2: Ask Groq with schema context
        $response = Http::withToken($this->token)->post(
            'https://api.groq.com/openai/v1/chat/completions',
            [
                'model' => $this->model,
                'messages' => [
                    [
                        'role' => 'system',
                        'content' =>
                            "You are a SQL generator. Use ONLY the following PostgreSQL schema:\n" .
                            $schemaText .
                            "\nNever include sensitive columns like passwords, tokens, or secrets.\n" .
                            "Only output valid SQL SELECT queries with no explanation."
                    ],
                    ['role' => 'user', 'content' => $prompt],
                ],
                'temperature' => 0.0,
                'max_tokens' => 256,
            ]
        );

        if ($response->failed()) {
            return [
                'ok' => false,
                'error' => $response->body(),
            ];
        }

        // Step 3: Clean up SQL output
        $output = trim($response->json()['choices'][0]['message']['content'] ?? '');
        $sql = preg_replace('/```(sql)?|```/', '', $output);
        $sql = trim($sql);

        // Step 4: Allow only SELECT queries
        if (!preg_match('/^\s*SELECT\s+/i', $sql)) {
            return [
                'ok' => false,
                'error' => 'Only SELECT queries are allowed.',
            ];
        }

        // Step 5: Secure rewrite -> handle SELECT *
        $sql = $this->sanitizeSelect($sql);

        // Step 6: Execute SQL safely
        try {
            $result = DB::select($sql);
        } catch (\Exception $e) {
            return [
                'ok' => false,
                'error' => $e->getMessage(),
            ];
        }

        $message = $this->generateMessage($prompt, $sql, $result);

        return [
            'ok' => true,
            'model' => $this->model,
            'prompt' => $prompt,
            'sql' => $sql,
            'results' => $result,
            'count' => count($result),
            'message' => $message,
        ];
    }

    protected function sanitizeSelect(string $sql): string
    {
        // Check if query uses SELECT *
        if (preg_match('/SELECT\s+\*\s+FROM\s+(\w+)/i', $sql, $matches)) {
            $table = $matches[1];

            // Get all columns from schema
            $cols = collect(DB::select("
                SELECT column_name
                FROM information_schema.columns
                WHERE table_schema = 'public'
                  AND table_name = ?
                ORDER BY ordinal_position
            ", [$table]))->pluck('column_name');

            // Filter restricted ones
            $allowed = $cols->reject(fn($col) => in_array($col, $this->restrictedColumns));

            if ($allowed->isNotEmpty()) {
                $sql = preg_replace(
                    '/SELECT\s+\*\s+FROM/i',
                    'SELECT ' . $allowed->implode(', ') . ' FROM',
                    $sql
                );
            }
        }

        // If query selects explicit columns (id, email, password, etc.)
        $sql = preg_replace_callback(
            '/SELECT\s+(.*?)\s+FROM/si',
            function ($matches) {
                $requestedCols = collect(explode(',', $matches[1]))
                    ->map(fn($col) => trim($col));

                $allowed = $requestedCols->reject(fn($col) =>
                    in_array(strtolower($col), $this->restrictedColumns)
                );

                return 'SELECT ' . $allowed->implode(', ') . ' FROM';
            },
            $sql
        );

        return $sql;
    }

    protected function generateMessage(string $prompt, string $sql, array $result): string
    {
        // No results
        if (empty($result)) {
            return "No records found.";
        }

        // If query looks like a count
        if (stripos($sql, 'count') !== false) {
            $count = $result[0]->count ?? 0;

            if ($count == 0) {
                return "There are no matching records.";
            } elseif ($count == 1) {
                return "There is 1 matching record.";
            } else {
                return "There are {$count} matching records.";
            }
        }

        // Otherwise generic
        return "Found " . count($result) . " record(s).";
    }
}
