<?php

namespace App\Models\Tenant\Finance;

use App\Models\Tenant\Booking\Booking;
use App\Models\tenant\project_module\Project;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Journal extends Model
{
    use HasFactory;
    protected $fillable = [
        'debit',
        'credit',
        'payment_type',
        'mode',
        'drawn_on',
        'instrument',
        'instrument_date',
        'opening_balance',
        'post_dated',
        'deposit_no',
        'deposit_date',
        'project_id',
        'booking_id',
        'payment_id',
        'account_id',
        'transaction_id',
    ];

    public function payment()
    {
        return $this->belongsTo(Payment::class);
    }
    public function project()
    {
        return $this->belongsTo(Project::class);
    }
    public function booking()
    {
        return $this->belongsTo(Booking::class);
    }
    public function account()
    {
        return $this->belongsTo(Account::class);
    }
    public function transaction()
    {
        return $this->belongsTo(Transaction::class);
    }
}
