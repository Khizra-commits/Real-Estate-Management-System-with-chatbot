<?php
namespace App\Service;

use Illuminate\Support\Facades\Http;

class GroqService
{
    protected $model;
    protected $token;

    public function __construct()
    {
        $this->model = env('GROQ_MODEL', 'mixtral-8x7b-32768');
        $this->token = env('GROQ_API_KEY');
    }

    public function query(string $prompt): string
    {
        $url = "https://api.groq.com/openai/v1/chat/completions";

        $response = Http::withToken($this->token)
            ->post($url, [
                'model' => $this->model,
                'messages' => [
                    ['role' => 'system', 'content' => 'You are a SQL generator. Only output valid SQL SELECT queries with no explanation.'],
                    ['role' => 'user', 'content' => $prompt],
                ],
                'temperature' => 0.0,
                'max_tokens' => 256,
            ]);

        if ($response->failed()) {
            throw new \RuntimeException("Groq API error: " . $response->body());
        }

        $json = $response->json();
        return trim($json['choices'][0]['message']['content'] ?? '');
    }
}
