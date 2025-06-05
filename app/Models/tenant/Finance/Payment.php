<?php

namespace App\Models\Tenant\Finance;

use App\Models\Tenant\Booking\PaymentInstallment;
use App\Models\tenant\project_module\Project;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    use HasFactory;
    protected $fillable = [
        'payment_type',
        'amount',
        'status',
        'mode',
        'description',
        'drawn_on',
        'instrument',
        'instrument_date',
        'post_dated',
        'deposit_no',
        'deposit_date',
        'voucher_no',
        'project_id',
        'installment_id'
    ];

    public function project()
    {
        return $this->belongsTo(Project::class);
    }
    public function installment()
    {
        return $this->belongsTo(PaymentInstallment::class);
    }
    public function transactions()
    {
        return $this->hasMany(Transaction::class);
    }
    public function bank()
    {
        return $this->belongsTo(Bank::class, 'drawn_on', 'id');
    }
}
