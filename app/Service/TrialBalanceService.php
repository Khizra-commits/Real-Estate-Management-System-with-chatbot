<?php
namespace App\Service;

use App\Models\Tenant\Finance\Account;

class TrialBalanceService
{
    public static function getTrialBalanceQuery(?string $from = null, ?string $to = null)
    {
        $query = Account::selectRaw('
            accounts.id,
            accounts.code,
            accounts.name AS account_name,
            accounts.nature,
            COALESCE(SUM(CASE WHEN transactions.status = \'approved\' THEN journals.debit ELSE 0 END), 0) AS debit,
            COALESCE(SUM(CASE WHEN transactions.status = \'approved\' THEN journals.credit ELSE 0 END), 0) AS credit
        ')
        ->leftJoin('journals', 'journals.account_id', '=', 'accounts.id')
        ->leftJoin('transactions', 'journals.transaction_id', '=', 'transactions.id')
        ->groupBy('accounts.id', 'accounts.code', 'accounts.name', 'accounts.nature')
        ->orderBy('accounts.code');

        if ($from || $to) {
            $query->where(function ($q) use ($from, $to) {
                if ($from) {
                    $q->where(function ($sub) use ($from) {
                        $sub->whereNotNull('transactions.created_at')
                            ->whereDate('transactions.created_at', '>=', $from);
                    });
                }
                if ($to) {
                    $q->where(function ($sub) use ($to) {
                        $sub->whereNotNull('transactions.created_at')
                            ->whereDate('transactions.created_at', '<=', $to);
                    });
                }
            });
        }

        return $query;
    }

}
