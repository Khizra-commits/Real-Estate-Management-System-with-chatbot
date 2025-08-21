<?php

namespace App\Service;
use App\Models\Tenant\Finance\Payment;

class CollectionReportService
{
    public function getCollectionReport($from, $to)
{
    $query = Payment::with([
        'installment.paymentPlan.booking.customer',
        'installment.paymentPlan.booking.plot.project',
    ]);

    if ($from && $to) {
        $query->whereBetween('created_at', [$from, $to]);
    }

    $payments = $query->paginate(8);

    // 👇 transform the paginator’s collection, not the paginator itself
    $payments->getCollection()->transform(function ($payment) {
        $booking = $payment->installment->paymentPlan->booking ?? null;
        return [
            'sr' => $payment->id,
            'customer' => $booking?->customer?->name ?? '-',
            'booking_detail' => $booking
                ? (
                    ' ' . $booking->plot?->plot_number
                    . ', ' . $booking->plot->block?->name
                    . ', ' . $booking->plot->project?->name
                )
                : '-',
            'date' => $payment->created_at->format('Y-m-d'),
            'ch' => $payment->cheque_no ?? '-',
            'drawnOn' => $payment->drawn_on ?? '-',
            'amount' => $payment->amount,
        ];
    });

    return $payments; // ✅ still a paginator object
}


}
