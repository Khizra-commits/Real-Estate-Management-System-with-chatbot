<?php

namespace App\Models\Tenant\Finance;

use App\Models\Tenant\Finance\Account;
use Illuminate\Database\Eloquent\Model;

class AccountOpeningBalance extends Model
{
    protected $fillable = [
        'account_id',
        'financial_year_id',
        'opening_balance',
    ];

    public function account()
    {
        return $this->belongsTo(Account::class);
    }

    public function financialYear()
    {
        return $this->belongsTo(FinancialYear::class);
    }
}
