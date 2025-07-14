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
                ->toArray(),
        ]);
    }

    public function approve(CancelBooking $cancelBooking)
    {
        $cancelBooking->update(['status' => 'approved']);

        return Redirect::route('cancel-bookings')
            ->with('success', 'Booking cancellation approved successfully.');
    }

    public function show(CancelBooking $cancelBooking)
    {
        $cancelBooking->load(['booking.plot', 'booking.customer.details']);

        $pdf = Pdf::loadView('pdf.cancel_booking_form', compact('cancelBooking'));
        return $pdf->stream('cancel_booking_form_' . $cancelBooking->id . '.pdf');
    }

}
