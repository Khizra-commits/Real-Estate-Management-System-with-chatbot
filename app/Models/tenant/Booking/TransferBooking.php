<?php

namespace App\Models\Tenant\Booking;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class TransferBooking extends Model
{
    use HasFactory;

    protected $fillable = [
        'booking_id',
        'ms',
        'user_id',
        'transfer_fee',
        'status',
        'remarks',
    ];

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }
}
