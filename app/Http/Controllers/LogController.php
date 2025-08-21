<?php
namespace App\Http\Controllers;

use App\Models\Tenant\Log;

class LogController extends Controller
{
    public function index()
    {
        $logs = Log::select('id','user_id','entity_type', 'message', 'created_at')
            ->with('user:id,name')
            ->orderBy('created_at', 'desc')
            ->paginate(8);

        return inertia('TenantPages/Logs/Index', [
            'logs' => $logs
        ]);
    }
}
