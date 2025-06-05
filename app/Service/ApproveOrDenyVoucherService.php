<?php

namespace App\Service;

use App\Models\Tenant\Finance\Transaction;
use App\Models\Tenant\Finance\Journal;
use Exception;
use Illuminate\Support\Facades\DB;

class ApproveOrDenyVoucherService
{
    public function approve($id)
    {
        DB::transaction(function () use ($id) {
            $transaction = Transaction::find($id);

            if (!$transaction) {
                throw new Exception('Transaction not found.');
            }

            if ($transaction->status !== 'pending') {
                throw new Exception('Only pending transactions can be approved.');
            }

            $journal = Journal::where('transaction_id', $transaction->id)->first();

            if (!$journal) {
                throw new Exception('Journal not found for this transaction.');
            }

            /// Get only approved journal entries of this account that were created before this journal
            $approvedJournalIds = Journal::where('account_id', $journal->account_id)
                ->whereHas('transaction', fn ($q) => $q->where('status', 'approved'))
                ->where('created_at', '<', $journal->created_at) // or use 'journal_date' if you have it
                ->pluck('id');

            $debitSum = Journal::whereIn('id', $approvedJournalIds)->sum('debit');
            $creditSum = Journal::whereIn('id', $approvedJournalIds)->sum('credit');

            $openingBalance = $debitSum - $creditSum;
            $journal->opening_balance = $openingBalance;
            $journal->save();

            // Update transaction status to approved
            $transaction->status = 'approved';
            $transaction->updated_at = now();
            $transaction->save();
        });
    }

    public function reject($id)
    {
        DB::transaction(function () use ($id) {
            $transaction = Transaction::find($id);

            if (!$transaction) {
                throw new Exception('Transaction not found.');
            }

            if ($transaction->status !== 'pending') {
                throw new Exception('Only pending transactions can be rejected.');
            }

            $transaction->status = 'denied';
            $transaction->updated_at = now();
            $transaction->save();
        });
    }
}
