<?php
namespace App\Http\Controllers;

use App\Service\GroqService;
use Illuminate\Http\Request;
use Inertia\Inertia;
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
}
