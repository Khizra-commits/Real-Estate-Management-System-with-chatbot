<?php

namespace App\Service;

use App\Models\Tenant\Booking\PaymentInstallment;
use App\Models\Tenant\Finance\Payment;
use App\Models\Tenant\Finance\Transaction;
use App\Models\Tenant\Finance\Journal;
use Illuminate\Support\Facades\DB;
class PayInstallmentService
{
    public function handle(PaymentInstallment $installment, $request): void
    {
        DB::transaction(function () use ($installment, $request) {
            $installment->load('paymentPlan.installments');

            // Update the installment status to paid
            $installment->update([
                'status' => 'paid',
                'paid_date' => now()->format('Y-m-d H:i:s')
            ]);

            $paymentPlan = $installment->paymentPlan;

            // Create a payment entry
            $payment = Payment::create([
                'payment_type' => 'installment',
                'amount' => $installment->amount,
                'status' => 'approved',
                'mode' => $request->payment_mode,
                'description' => 'Payment for installment #' . $installment->id,
                'drawn_on' => $request->bank_id,
                'instrument' => $request->instrument_number,
                'instrument_date' => $request->instrument_date,
                'post_dated' => false,
                'deposit_no' => null,
                'deposit_date' => null,
                'voucher_no' => 'VCH-' . now()->timestamp,
                'project_id' => $paymentPlan->project_id ?? null,
                'installment_id' => $installment->id,
            ]);

            switch (strtolower($request->payment_mode)) {
                case 'cash':
                case 'cash deposit':
                    $voucherType = $request->debit_account_id ? 'CRV' : 'CPV';
                    break;
                case 'cheque':
                case 'pay order':
                case 'online':
                    $voucherType = $request->debit_account_id ? 'BRV' : 'BPV';
                    break;
                case 'adjustment':
                    $voucherType = 'JV';
                    break;
                default:
                    $voucherType = 'JV';
                    break;
            }
            // Create a transaction entry
            $transaction = Transaction::create([
                'status' => 'pending',
                'old_voucher' => null,
                'voucher_no' => 'VCH-' . now()->timestamp,
                'voucher_type' => $voucherType,
                'compound_type' => 'general',
                'total_amount' => $installment->amount,
                'clearance_date' => now()->format('Y-m-d'),
                'voucher_photo' => null,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            // Create a journal entry
            Journal::create([
                'debit' => $installment->amount,
                'credit' => 0,
                'payment_type' => 'installment',
                'mode' => $request->payment_mode,
                'drawn_on' => $request->bank_id,
                'instrument' => $request->instrument_number,
                'instrument_date' => $request->instrument_date,
                'opening_balance' => 0,
                'project_id' => $paymentPlan->project_id ?? null,
                'booking_id' => $paymentPlan->booking_id ?? null,
                'payment_id' => $payment->id,
                'account_id' => $request->debit_account_id,
                'transaction_id' => $transaction->id,
            ]);

            Journal::create([
                'debit' => 0,
                'credit' => $installment->amount,
                'payment_type' => 'installment',
                'mode' => $request->payment_mode,
                'drawn_on' => $request->bank_id,
                'instrument' => $request->instrument_number,
                'instrument_date' => $request->instrument_date,
                'opening_balance' => 0,
                'project_id' => $paymentPlan->project_id ?? null,
                'booking_id' => $paymentPlan->booking_id ?? null,
                'payment_id' => $payment->id,
                'account_id' => $request->credit_account_id, // Credit account (make sure to pass this in your request)
                'transaction_id' => $transaction->id,
            ]);

            // Update the payment plan and related entities
            if ($paymentPlan) {
                $totalInstallments = $paymentPlan->installments()->count();
                $paidInstallments = $paymentPlan->installments()->where('status', 'paid')->count();

                if ($paidInstallments === $totalInstallments) {
                    $paymentPlan->update(['status' => 'completed']);

                    if ($paymentPlan->booking) {
                        $plot = $paymentPlan->booking->plot;
                        if ($plot && $plot->project) {
                            $plot->update(['status' => true]);
                        }
                    }
                } elseif ($paidInstallments > 0) {
                    $paymentPlan->update(['status' => 'active']);
                    if ($paymentPlan->booking) {
                        $paymentPlan->booking()->update(['status' => 'confirmed']);
                    }
                }
            }
        });
    }
}
