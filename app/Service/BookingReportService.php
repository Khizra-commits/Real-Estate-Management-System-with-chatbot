<?php

namespace App\Service;

use App\Models\Tenant\Booking\Booking;
use Illuminate\Support\Facades\DB;

class BookingReportService
{
   public function getBookingReport(?string $from = null, ?string $to = null)
    {
        $query = Booking::with([
            'plot.project',
            'plot.block.blockType',
            'paymentPlan.installments',
        ])
            ->when($from, fn($q) => $q->whereDate('created_at', '>=', $from))
            ->when($to, fn($q) => $q->whereDate('created_at', '<=', $to))
            ->latest();

        $bookings = $query->paginate(10);

        // Append totals
        $bookings->getCollection()->transform(function ($booking) {
            $installments = $booking->paymentPlan->installments ?? collect();

            $total_paid = $installments->where('status', 'paid')->sum('amount');
            $total_amount = $installments->sum('amount');
            $balance = $total_amount - $total_paid;

            $booking->total_paid = $total_paid;
            $booking->balance = $balance;

            $booking->block_type = $booking->plot->block->blockType->name ?? null;

            return $booking;
        });
        return $bookings;
    }

}
