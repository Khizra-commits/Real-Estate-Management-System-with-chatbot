<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class ProfitLossResource
{
     public function __construct(public object $row) {}

    public function toArray(): array
    {
        return [
            'account_id' => $this->row->account_id ?? null,
            'account_name' => $this->row->account_name,
            'nature' => $this->category(),
            'debit' => $this->row->debit,
            'credit' => $this->row->credit,
        ];
    }

    public function category(): string
    {
        $nature = strtolower(trim($this->row->nature));
        if (preg_match('/^006/', $nature)) return 'Revenue';
        if (preg_match('/^007/', $nature)) return 'Expense';
        if (preg_match('/^008/', $nature)) return 'Cost of Sale';
        return 'Unknown';
    }
}
