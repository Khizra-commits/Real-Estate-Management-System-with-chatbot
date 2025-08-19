<?php
namespace App\Http\Controllers;

use App\Service\GroqService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Illuminate\Support\Facades\Http;

class LLMQueryController extends Controller
{
    public function index()
    {
        return Inertia::render('TenantPages/LLM/Query');
    }

    public function run(Request $request, GroqService $groqService)
    {
        $prompt = $request->input('prompt');
        if (empty($prompt)) {
            return Inertia::render('TenantPages/LLM/Query', [
                'response' => [
                    'ok' => false,
                    'message' => 'Please enter a question before asking.',
                    'results' => [],
                ],
            ]);
        }

        $data = $groqService->run($prompt);

        if (! $data['ok']) {
            return response()->json($data, 500);
        }

        return Inertia::render('TenantPages/LLM/Query', [
            'response' => $data
        ]);
    }

    // public function run(Request $request)
    // {
    //     $prompt = $request->input('prompt', 'Translate to SQL: How many bookings are pending?');
    //     $model = env('GROQ_MODEL', 'llama-3.3-70b-versatile');
    //     $token = env('GROQ_API_KEY');

    //     // Step 1: Extract schema dynamically
    //     $tables = DB::select("
    //         SELECT table_name, column_name
    //         FROM information_schema.columns
    //         WHERE table_schema = 'public'
    //         ORDER BY table_name, ordinal_position
    //     ");

    //     $schemaText = collect($tables)
    //         ->groupBy('table_name')
    //         ->map(function ($cols, $table) {
    //             $columns = collect($cols)->pluck('column_name')->join(', ');
    //             return "$table($columns)";
    //         })
    //         ->join("\n");

    //     // Step 2: Ask Groq with schema context
    //     $response = Http::withToken($token)->post(
    //         'https://api.groq.com/openai/v1/chat/completions',
    //         [
    //             'model' => $model,
    //             'messages' => [
    //                 [
    //                     'role' => 'system',
    //                     'content' =>
    //                         "You are a SQL generator. Use ONLY the following PostgreSQL schema:\n" .
    //                         $schemaText .
    //                         "\nOnly output valid SQL SELECT queries with no explanation."
    //                 ],
    //                 ['role' => 'user', 'content' => $prompt],
    //             ],
    //             'temperature' => 0.0,
    //             'max_tokens' => 256,
    //         ]
    //     );

    //     if ($response->failed()) {
    //         return response()->json(['ok' => false, 'error' => $response->body()], 500);
    //     }

    //     // Step 3: Clean up SQL output
    //     $output = trim($response->json()['choices'][0]['message']['content'] ?? '');
    //     $sql = preg_replace('/```(sql)?|```/', '', $output);
    //     $sql = trim($sql);

    //     // Step 4: Allow only SELECT queries
    //     if (!preg_match('/^\s*SELECT\s+/i', $sql)) {
    //         return response()->json(['ok' => false, 'error' => 'Only SELECT queries are allowed.'], 400);
    //     }

    //     // Step 5: Execute SQL
    //     try {
    //         $result = DB::select($sql);
    //     } catch (\Exception $e) {
    //         return response()->json(['ok' => false, 'error' => $e->getMessage()], 500);
    //     }

    //     // Step 6: Return for frontend
    //     return Inertia::render('TenantPages/LLM/Query', [
    //         'response' => [
    //             'ok' => true,
    //             'model' => $model,
    //             'prompt' => $prompt,
    //             'sql' => $sql,
    //             'results' => $result
    //         ]
    //     ]);
    // }

}
