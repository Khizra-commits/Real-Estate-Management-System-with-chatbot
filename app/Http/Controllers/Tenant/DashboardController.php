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
        $plotCounts = Plot::selectRaw("
        COUNT(*) as total,
        COUNT(*) FILTER (WHERE status = true) as sold,
        COUNT(*) FILTER (WHERE status = false) as unsold
        ")->first();
        $bookingCounts = Booking::selectRaw("
            COUNT(*) as total,
            COUNT(*) FILTER (WHERE status = 'approved') as approved,
            COUNT(*) FILTER (WHERE status = 'unapproved') as unapproved,
            COUNT(*) FILTER (WHERE status = 'cancelled') as cancelled
        ")->first();
        $pendingVoucherCount = Transaction::where('status', 'pending')->count();

        return Inertia::render('TenantPages/Dashboard',[
            'stats' => [
                'totalPlots' => $plotCounts->total,
                'soldPlots' => $plotCounts->sold,
                'unsoldPlots' => $plotCounts->unsold,
                'totalBlocks' => Block::count(),

                'totalBookings' => $bookingCounts->total,
                'approvedBookings' => $bookingCounts->approved,
                'unapprovedBookings' => $bookingCounts->unapproved,
                'cancelledBookings' => $bookingCounts->cancelled,
                'plotBookings' => $bookingCounts->total,

                'pendingVouchers' => $pendingVoucherCount,
            ]
        ]);
    }
}
