<?php

namespace App\Service;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Collection;
use App\Http\Resources\ProfitLossResource;

class ProfitLossService
{
    public function __construct(
        protected ?string $from = null,
        protected ?string $to = null
    ) {}

    public function report(): Collection
    {
        return $this->query()->get()->map(fn ($row) => new ProfitLossResource($row));
    }

    public function summary(): array
    {
        $report = $this->report();
        $grouped = $report->groupBy('category');

        $revenue = $grouped->get('Revenue', collect());
        $expense = $grouped->get('Expense', collect());
        $costOfSale = $grouped->get('Cost of Sale', collect());

        $totalRevenue = $revenue->sum(fn ($x) => $x->row->debit - $x->row->credit);
        $totalExpense = $expense->sum(fn ($x) => $x->row->debit - $x->row->credit);
        $totalCost = $costOfSale->sum(fn ($x) => $x->row->debit - $x->row->credit);

        return [
            'total_income' => round($totalRevenue, 2),
            'total_expense' => round($totalExpense, 2),
            'total_cost_sale' => round($totalCost, 2),
            'gross_profit' => round($totalRevenue - $totalCost, 2),
            'net_profit' => round($totalRevenue - ($totalExpense + $totalCost), 2),
        ];
    }

    protected function query()
    {
        return DB::table('journals')
            ->join('accounts', 'journals.account_id', '=', 'accounts.id')
            ->join('transactions', 'journals.transaction_id', '=', 'transactions.id')
            ->select(
                'accounts.id as account_id',
                'accounts.name as account_name',
                'accounts.nature',
                DB::raw('SUM(journals.debit) as debit'),
                DB::raw('SUM(journals.credit) as credit')
            )
            ->where('transactions.status', 'approved')
            ->when($this->from, fn ($q) => $q->whereDate('journals.created_at', '>=', $this->from))
            ->when($this->to, fn ($q) => $q->whereDate('journals.created_at', '<=', $this->to))
            ->groupBy('accounts.id', 'accounts.name', 'accounts.nature');
    }
}
