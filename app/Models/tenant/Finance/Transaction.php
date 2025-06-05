<?php

namespace App\Models\Tenant\Finance;

use App\Models\Tenant\Booking\Booking;
use App\Models\tenant\project_module\Project;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;
    protected $fillable = [
        'status',
        'old_voucher',
        'voucher_no',
        'voucher_type',
        'compound_type',
        'total_amount',
        'clearance_date',
        'voucher_photo',
        'created_at',
        'updated_at'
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
    public function journals()
    {
        return $this->hasMany(Journal::class);
    }

}
