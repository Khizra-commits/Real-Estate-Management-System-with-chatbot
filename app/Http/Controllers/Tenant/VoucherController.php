<?php
namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\Tenant\Finance\Account;
use App\Models\Tenant\Finance\CustomerBank;
use App\Models\Tenant\Finance\Journal;
use App\Models\Tenant\Finance\Payment;
use App\Models\Tenant\Finance\Transaction;
use App\Models\tenant\project_module\Project;
use App\Service\ApproveOrDenyVoucherService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;

class VoucherController extends Controller
{
    public function index()
    {
        $vouchers = Transaction::with('journals')->paginate(10);

        return Inertia::render('TenantPages/Voucher/Index', [
            'vouchers' => $vouchers->toArray(),
        ]);
    }

    public function create()
    {
        $projects = Project::all()->toArray();
        $accounts = Account::all()->toArray();
        $banks = CustomerBank::all()->toArray();

        return Inertia::render('TenantPages/Voucher/Create', [
            'projects' => $projects,
            'accounts' => $accounts,
            'banks' => $banks,
        ]);
    }

    public function store(Request $request)
    {
        // Create a payment entry
        $payment = Payment::create([
            'payment_type' => 'direct voucher',
            'amount' => $request->amount,
            'status' => 'approved',
            'mode' => $request->payment_mode,
            'description' => 'direct voucher',
            'drawn_on' => $request->bank_id,
            'instrument' => $request->instrument_number,
            'instrument_date' => $request->instrument_date,
            'post_dated' => false,
            'deposit_no' => null,
            'deposit_date' => null,
            'voucher_no' => 'VCH-' . now()->timestamp,
            'project_id' => $request->project_id ?? null,
            'installment_id' => null,
        ]);

        // Create a transaction entry
        $transaction = Transaction::create([
            'status' => 'pending',
            'old_voucher' => null,
            'voucher_no' => 'VCH-' . now()->timestamp,
            'voucher_type' => $request->voucher_type,
            'compound_type' => 'general',
            'total_amount' => $request->amount,
            'clearance_date' => now()->format('Y-m-d'),
            'voucher_photo' => null,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // Create a journal entry
        Journal::create([
            'debit' => $request->amount,
            'credit' => 0,
            'payment_type' => 'direct voucher',
            'mode' => $request->payment_mode,
            'drawn_on' => $request->bank_id,
            'instrument' => $request->instrument_number,
            'instrument_date' => $request->instrument_date,
            'opening_balance' => 0,
            'project_id' => $request->project_id ?? null,
            'booking_id' => null,
            'payment_id' => $payment->id,
            'account_id' => $request->debit_account_id,
            'transaction_id' => $transaction->id,
        ]);

        Journal::create([
            'debit' => 0,
            'credit' => $request->amount,
            'payment_type' => 'direct voucher',
            'mode' => $request->payment_mode,
            'drawn_on' => $request->bank_id,
            'instrument' => $request->instrument_number,
            'instrument_date' => $request->instrument_date,
            'opening_balance' => 0,
            'project_id' => $request->project_id ?? null,
            'booking_id' => null,
            'payment_id' => $payment->id,
            'account_id' => $request->credit_account_id,
            'transaction_id' => $transaction->id,
        ]);


        return back()->with('success', 'Voucher created successfully.');
    }

    public function approve($id, ApproveOrDenyVoucherService $service)
    {
        try {
            $service->approve($id);
            return back()->with('success', 'Voucher approved successfully.');
        } catch (\Throwable $e) {
            Log::error('Error approving voucher: ' . $e->getMessage());
            return back()->with('error', 'Failed to approve voucher: ' . $e->getMessage());
        }
    }

    public function deny($id, ApproveOrDenyVoucherService $service)
    {
        try {
            $service->reject($id);
            return back()->with('success', 'Voucher rejected successfully.');
        } catch (\Throwable $e) {
            Log::error('Error rejecting voucher: ' . $e->getMessage());
            return back()->with('error', 'Failed to reject voucher: ' . $e->getMessage());
        }
    }
}
