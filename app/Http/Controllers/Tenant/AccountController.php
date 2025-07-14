<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Http\Requests\AccountRequest;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\Tenant\Finance\Account;
use App\Models\Tenant\Finance\AccountOpeningBalance;
use App\Models\Tenant\Finance\Bank;
use App\Models\Tenant\Finance\FinancialYear;
use App\Service\StoreOrUpdateAccountService;
use Illuminate\Http\Request;
class AccountController extends Controller
{
    public function index(): Response
    {
        $accounts = Account::paginate(10);
        $accounts->load('bank');

        // Transform accounts collection to add computed closing balance for each account
        $accounts->getCollection()->transform(function ($account) {
            // Sum only approved journal entries for the account
            $debitSum = \App\Models\Tenant\Finance\Journal::where('account_id', $account->id)
                ->whereHas('transaction', fn ($q) => $q->where('status', 'approved'))
                ->sum('debit');

            $creditSum = \App\Models\Tenant\Finance\Journal::where('account_id', $account->id)
                ->whereHas('transaction', fn ($q) => $q->where('status', 'approved'))
                ->sum('credit');

            // Calculate the closing balance: debit minus credit
            $account->closing_balance = $debitSum - $creditSum;
            return $account;
        });
        return Inertia::render('TenantPages/Accounts/Index', [
            'accounts' => $accounts->toArray(),
        ]);
    }

    public function create(): Response
    {
        $banks = Bank::select('id', 'bank_name')->get();
        return Inertia::render('TenantPages/Accounts/Create', [
            'banks' => $banks->toArray(),
        ]);
    }

    public function store(AccountRequest $request, StoreOrUpdateAccountService $action)
    {
        $validated = $request->validated();

        $action->handle($validated);

        return redirect()->route('accounts')
            ->with('success', 'Account created successfully.');
    }

    public function show(Account $account): Response
    {
        return Inertia::render('TenantPages/Accounts/Show', [
            'account' => $account,
        ]);
    }
    public function edit(Account $account): Response
    {
        $banks = Bank::select('id', 'bank_name')->get();
        $account->load('bank');
        return Inertia::render('TenantPages/Accounts/Edit', [
            'account' => $account->toArray(),
            'banks' => $banks->toArray(),
        ]);
    }
    public function update(AccountRequest $request, Account $account, StoreOrUpdateAccountService $action)
    {
        $validated = $request->validated();

        $action->handle($validated, $account);

        return redirect()->route('accounts')
            ->with('success', 'Account updated successfully.');
    }

    public function destroy(Account $account)
    {
        $account->delete();

        return redirect()->route('accounts')
            ->with('success', 'Account deleted successfully.');
    }

    public function addopeningBalance(Account $account): Response
    {
        $account = Account::find($account->id);
        $financial_years = FinancialYear::all();

        return Inertia::render('TenantPages/Accounts/AddOpeningBalance', [
            'account' => $account->toArray(),
            'financial_years' => $financial_years->toArray(),
        ]);
    }

    public function storeopeningBalance(Request $request, Account $account)
    {
        // Check if the account already has an opening balance for the selected financial year
        $existingOpeningBalance = AccountOpeningBalance::where('account_id', $account->id)
            ->where('financial_year_id', $request->financial_year)
            ->first();

        if ($existingOpeningBalance) {
            return redirect()->back()
                ->with('error', 'Opening balance for this financial year already exists.');
        }

        // Create a new opening balance record
        AccountOpeningBalance::create([
            'account_id' => $account->id,
            'financial_year_id' => $request->financial_year,
            'opening_balance' => $request->opening_balance,
        ]);

        return redirect()->route('accounts')
            ->with('success', 'Opening balance added successfully.');
    }
}
