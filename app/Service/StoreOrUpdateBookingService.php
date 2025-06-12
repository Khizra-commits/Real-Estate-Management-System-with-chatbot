<?php
namespace App\Service;

use App\Models\Tenant\Booking\Booking;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
class StoreOrUpdateBookingService
{
    public function handle(array $validated, ?Booking $booking = null): Booking
    {
        return DB::transaction(function () use ($validated, $booking) {

            $data = Arr::except($validated, ['selected_features', 'feature_charges']);
            $booking = $booking
                ? tap($booking)->update($data)
                : Booking::create($data);

            $booking->features()->sync($validated['selected_features'] ?? []);

            //create payment plan if booking payment tupe is full payment
            if ($booking->payment_type === 'full_payment') {
                $booking->paymentPlan()->create([
                    'down_payment' => 0,
                    'no_of_installments' => 1,
                    'installment_amount' => $booking->agreed_amount,
                    'payment_frequency' => 'monthly',
                    'due_date' => now()->format('Y-m-d'),
                    'status' => 'pending',
                ]);
                $booking->paymentPlan->installments()->create([
                    'installment_number' => 1,
                    'amount' => $booking->agreed_amount,
                    'due_date' => now()->format('Y-m-d'),
                    'status' => 'pending',
                    'remarks' => 'Full payment'
                ]);
            }

            return $booking;
        });

    }
}
