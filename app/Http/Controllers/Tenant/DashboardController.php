<?php

namespace App\Http\Controllers\Tenant;

use Inertia\Inertia;
use Inertia\Response;
use App\Http\Controllers\Controller;
use App\Models\Tenant\Booking\Booking;
use App\Models\Tenant\Booking\TransferBooking;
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
            COUNT(*) FILTER (WHERE status = 'confirmed') as confirmed,
            COUNT(*) FILTER (WHERE status = 'pending') as pending,
            COUNT(*) FILTER (WHERE status = 'cancelled') as cancelled
        ")->first();
        $pendingVoucherCount = Transaction::where('status', 'pending')->count();

        return Inertia::render('TenantPages/Dashboard',[
            'stats' => [
                'totalPlots' => $plotCounts->total??0,
                'soldPlots' => $plotCounts->sold??0,
                'unsoldPlots' => $plotCounts->unsold??0,
                'totalBlocks' => Block::count()??0,

                'totalBookings' => $bookingCounts->total??0,
                'confirmedBookings' => $bookingCounts->confirmed??0,
                'pendingBookings' => $bookingCounts->pending??0,
                'cancelledBookings' => $bookingCounts->cancelled??0,
                'transferredBookings' => TransferBooking::count()??0,

                'pendingVouchers' => $pendingVoucherCount??0,
            ]
        ]);
    }
}
