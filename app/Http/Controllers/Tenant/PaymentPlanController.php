<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\Tenant\Booking\PaymentPlan;
use App\Models\Tenant\Booking\Booking;
use Inertia\Inertia;
use App\Models\Tenant\Booking\PaymentInstallment;
use App\Http\Requests\PaymentPlanRequest;
use App\Models\Tenant\Finance\Account;
use App\Models\Tenant\Finance\CustomerBank;
use App\Service\StorePaymentPlanService;
use App\Service\PayInstallmentService;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;

class PaymentPlanController extends Controller
{
    public function index()
    {
        $paymentPlans = PaymentPlan::with(['booking.customer'])
            ->latest()
            ->paginate(8);

        return Inertia::render('TenantPages/PaymentPlan/Index', [
            'payment_plans' => $paymentPlans->toArray()
        ]);
    }

    public function create()
    {
        $bookings = Booking::with('customer')
            ->where('status', 'pending')
            ->where('payment_type', 'installments')
            ->select('id', 'registry', 'customer_id', 'agreed_amount')
            ->get();

        return Inertia::render('TenantPages/PaymentPlan/Create', [
            'bookings' => $bookings->toArray()
        ]);
    }

    public function store(PaymentPlanRequest $request, StorePaymentPlanService $service)
    {
        $service->handle($request->validated());

        return redirect()->route('payment-plans')
            ->with('success', 'Payment plan created successfully.');
    }

    public function showInstallments(PaymentPlan $paymentPlan)
    {
        $paymentPlan->load(['booking.customer']);
        $installments = $paymentPlan->installments()->paginate(8);

        return Inertia::render('TenantPages/PaymentPlan/Installments', [
            'payment_plan' => $paymentPlan,
            'installments' => $installments,
        ]);
    }


    public function destroy(PaymentPlan $paymentPlan)
    {
        $paymentPlan->delete();

        return redirect()->route('payment-plans')
            ->with('success', 'Payment plan deleted successfully.');
    }

    public function payView(PaymentInstallment $installment)
    {
        $installment->load(['paymentPlan.booking.customer', 'paymentPlan.booking.plot']);
        $paymentPlan = $installment->paymentPlan;
        $booking = $paymentPlan->booking;
        $customer = $booking->customer;
        $plot = $booking->plot;
        $projectName = $plot->project->name;
        $blockName = $plot->block->name;
        $accounts = Account::all()->toArray();
        $banks = CustomerBank::all()->toArray();

        return Inertia::render('TenantPages/PaymentPlan/Payment', [
            'installment' => $installment,
            'paymentPlan' => $paymentPlan,
            'booking' => $booking,
            'customer' => $customer,
            'plot' => $plot,
            'projectName' => $projectName,
            'blockName' => $blockName,
            'accounts' => $accounts,
            'banks' => $banks,
        ]);
    }

    public function payInstallment(Request $request, PaymentInstallment $installment, PayInstallmentService $service)
    {
        try {
            $service->handle($installment, $request);

            return redirect()->route('payment-plans.installments', $installment->paymentPlan->id)
                 ->with('success', 'Installment marked as paid successfully.');
        } catch (\Throwable $e) {
            \Log::error('Unexpected error: ' . $e->getMessage());
            return back()->with('error', 'Something went wrong.');
        }
    }

    public function downloadPaymentPlan(PaymentPlan $paymentPlan)
    {
        $paymentPlan->load(['booking.customer','booking.plot', 'installments']);
        $pdf = Pdf::loadView('pdf.payment_plan', [
            'paymentPlan' => $paymentPlan
        ]);
        return $pdf->stream('paymentPlan' . $paymentPlan->id . '.pdf');
    }

   public function downloadInvoiceOrReceipt(Request $request, PaymentInstallment $installment)
    {
        $installment->load(['paymentPlan.booking.customer', 'paymentPlan.booking.plot']);
        $isReceipt = $request->query('type') === 'receipt';
        $paymentPlan = $installment->paymentPlan;
        $booking = $paymentPlan->booking;
        $customer = $booking->customer->name;
        $plot = $booking->plot;
        $projectName = $plot->project->name;
        $blockName = $plot->block->name;

        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('pdf.invoice_receipt', [
            'installment' => $installment,
            'isReceipt' => $isReceipt,
            'paymentPlan' => $paymentPlan,
            'booking' => $booking,
            'customer' => $customer,
            'plot' => $plot,
            'projectName' => $projectName,
            'blockName' => $blockName,
        ]);
        $fileName = ($isReceipt ? 'receipt_' : 'invoice_') . $installment->id . '.pdf';
        return $pdf->stream($fileName);
    }
}
