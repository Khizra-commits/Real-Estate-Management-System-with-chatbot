<?php

namespace App\Http\Controllers\Tenant;

use Inertia\Inertia;
use Inertia\Response;
use App\Http\Controllers\Controller;
use App\Models\Tenant\Booking\Booking;
use App\Models\Tenant\Finance\Transaction;
use App\Models\tenant\project_module\Block;
use App\Models\tenant\project_module\Plot;

class DashboardController extends Controller
{
    /**
     * Display the tenant dashboard.
     */
    public function index(): Response
    {
        return Inertia::render('TenantPages/Dashboard',[
            'stats' => [
                'totalPlots' => Plot::count(),
                'totalBlocks' => Block::count(),
                'soldPlots' => Plot::where('status', true)->count(),
                'unsoldPlots' => Plot::where('status', false)->count(),
                'totalBookings' => Booking::count(),
                'approvedBookings' => Booking::where('status', 'approved')->count(),
                'unapprovedBookings' => Booking::where('status', 'unapproved')->count(),
                'cancelledBookings' => Booking::where('status', 'cancelled')->count(),
                'plotBookings' => Booking::count(),
                'pendingVouchers' => Transaction::where('status', 'pending')->count(),
            ]
        ]);
    }
}
