<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\Tenant\Booking\TransferBooking;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;
use Barryvdh\DomPDF\Facade\Pdf;

class TransferBookingController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('TenantPages/TransferBooking/Index', [
            'transferBookings' => TransferBooking::with(['booking.plot', 'booking.customer'])
                ->latest()
                ->paginate(10)
        ]);
    }

    public function approve(TransferBooking $transferBooking)
    {
        $transferBooking->booking->update([
            'customer_id' => $transferBooking->user_id,
        ]);
        $transferBooking->update(['status' => 'approved']);

        return Redirect::route('transfer-bookings')
            ->with('success', 'Booking transfer approved successfully.');
    }

    public function show(TransferBooking $transferBooking)
    {
        $transferBooking->load(['booking.plot', 'booking.customer.details']);

        $pdf = Pdf::loadView('pdf.transfer_booking_form', compact('transferBooking'));
        return $pdf->stream('transfer_booking_form_' . $transferBooking->id . '.pdf');
    }

}
