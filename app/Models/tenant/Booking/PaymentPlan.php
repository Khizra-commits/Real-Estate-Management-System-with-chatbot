<?php

namespace App\Models\Tenant\Booking;

use App\Models\Tenant\Booking\Booking;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PaymentPlan extends Model
{
    use HasFactory;

    protected $fillable = [
        'booking_id',
        'down_payment',
        'installments',
        'installment_amount',
        'payment_frequency',
        'due_date',
        'status',
    ];

    protected $casts = [
        'down_payment' => 'decimal:2',
        'installment_amount' => 'decimal:2',
        'due_date' => 'date',
    ];

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }

    public function Installments(): HasMany
    {
        return $this->hasMany(PaymentInstallment::class);
    }
}
