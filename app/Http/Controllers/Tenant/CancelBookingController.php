<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\Tenant\Booking\CancelBooking;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;
use Barryvdh\DomPDF\Facade\Pdf;

class CancelBookingController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('TenantPages/CancelBooking/Index', [
            'cancelBookings' => CancelBooking::with(['booking.plot', 'booking.customer'])
                ->latest()
                ->paginate(10)
        ]);
    }

    public function approve(CancelBooking $booking)
    {
        $booking->update(['status' => 'approved']);

        return Redirect::route('cancel-bookings')
            ->with('success', 'Booking cancellation approved successfully.');
    }

    public function show(CancelBooking $cancelBooking): Response
    {
        $cancelBooking->load(['booking.plot', 'booking.customer.details']);

        return Inertia::render('TenantPages/CancelBooking/Show', [
            'cancelBooking' => [
                ...$cancelBooking->toArray(),
                'created_at' => $cancelBooking->created_at,
            ],
        ]);
    }

}
