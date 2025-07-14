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
                ->toArray()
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
        $refund = $transferBooking->booking->agreed_amount - $transferBooking->transfer_fee;
        $recieved = $transferBooking->booking->paymentPlan->installment?->status === 'paid';

        $pdf = Pdf::loadView('pdf.transfer_booking_form', compact('transferBooking', 'refund', 'recieved'));
        return $pdf->stream('transfer_booking_form_' . $transferBooking->id . '.pdf');
    }

}
