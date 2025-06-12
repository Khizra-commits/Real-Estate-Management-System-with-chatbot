<?php

namespace App\Service;

use App\Models\Tenant\Booking\Booking;
use App\Models\Tenant\Booking\PaymentPlan;
use Carbon\Carbon;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\DB;
class StorePaymentPlanService
{
    public function handle(array $validated): PaymentPlan
    {
        return DB::transaction(function () use ($validated) {

            $booking = Booking::findOrFail($validated['booking_id']);
            $plotPrice = $booking->agreed_amount;

            $totalPlanned = (float) $validated['down_payment']
                + ((int) $validated['installments'] * (float) $validated['installment_amount']);

            if (round($totalPlanned, 2) !== round((float) $plotPrice, 2)) {
                throw ValidationException::withMessages([
                    'installment_amount' => "The total planned amount (Rs {$totalPlanned}) must exactly match the agreed plot price of Rs {$plotPrice}."
                ]);
            }

            $paymentPlan = PaymentPlan::create([
                'booking_id' => $validated['booking_id'],
                'down_payment' => $validated['down_payment'],
                'no_of_installments' => $validated['installments'],
                'installment_amount' => $validated['installment_amount'],
                'payment_frequency' => $validated['payment_frequency'],
                'due_date' => $validated['due_date'],
                'status' => 'pending',
            ]);

            $this->createInstallments($paymentPlan, $validated);

            return $paymentPlan;
        });

    }

    protected function createInstallments(PaymentPlan $paymentPlan, array $validated): void
    {
        $dueDate = Carbon::parse($validated['due_date']);

        $frequencyMonths = [
            'monthly' => 1,
            'quarterly' => 3,
            'semi-annual' => 6,
            'annual' => 12,
        ];

        // Create the first installment as the down payment
        $paymentPlan->installments()->create([
            'installment_number' => 1,
            'amount' => $validated['down_payment'],
            'due_date' => $dueDate, // Down payment due date is the initial due date
            'status' => 'pending',
            'remarks' => 'down payment'

        ]);

        $noOfInstallments = $validated['installments'] + 1; // Exclude the down payment

        // Calculate the remaining installments
        for ($i = 2; $i <= $noOfInstallments; $i++) {
            $installmentDueDate = $dueDate->copy()->addMonths(($i - 1) * $frequencyMonths[$validated['payment_frequency']]);

            $paymentPlan->installments()->create([
                'installment_number' => $i,
                'amount' => $validated['installment_amount'],
                'due_date' => $installmentDueDate,
                'status' => 'pending',
            ]);
        }
    }
}
