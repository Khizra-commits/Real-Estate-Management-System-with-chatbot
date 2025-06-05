<?php

namespace App\Service;

use Illuminate\Support\Facades\DB;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
class AccountsReportService
{
    public static function getAccountsReport(?string $from = null, ?string $to = null, int $perPage = 50): LengthAwarePaginator
    {
        $query = DB::table('accounts')
            ->join('journals', 'accounts.id', '=', 'journals.account_id')
            ->join('transactions', 'journals.transaction_id', '=', 'transactions.id')
            ->select(
                'journals.created_at as date',
                'accounts.code as accountNo',
                'accounts.name as accountName',
                'accounts.nature',
                'transactions.voucher_no as voucherNo',
                'journals.payment_type as paymentType',
                'accounts.opening_balance as openingBalanceDb',
                'accounts.opening_balance as openingBalanceCr',
                'journals.debit',
                'journals.credit',
                DB::raw('(journals.debit - journals.credit) as balance'),
                'journals.mode',
                'journals.instrument',
                'journals.drawn_on as drawnOn',
                'transactions.status as transactionStatus',
            );

        if ($from) {
            $query->whereDate('journals.created_at', '>=', $from);
        }

        if ($to) {
            $query->whereDate('journals.created_at', '<=', $to);
        }

        return $query->orderBy('date')->paginate($perPage);
    }
}
