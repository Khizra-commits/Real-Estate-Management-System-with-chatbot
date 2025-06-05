<?php

namespace App\Models\Tenant\Booking;

use App\Models\Tenant\Project_module\Plot;
use App\Models\Tenant\User;
use App\Models\Tenant\Booking\PaymentPlan;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Booking extends Model
{
    use HasFactory;

    protected $fillable = [
        'registry',
        'booking_date',
        'status',
        'total_price',
        'discount',
        'agreed_amount',
        'remarks',
        'payment_type',
        'plot_id',
        'customer_id',
        'dealer_commission',
        'sales_person_commission',
    ];

    protected $casts = [
        'booking_date' => 'date',
        'total_price' => 'decimal:2',
    ];

    public function plot(): BelongsTo
    {
        return $this->belongsTo(Plot::class);
    }

    public function customer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'customer_id');
    }

    public function paymentPlan(): HasOne
    {
        return $this->hasOne(PaymentPlan::class);
    }

    public function features()
    {
        return $this->belongsToMany(PlotFeature::class, 'booking_feature', 'booking_id', 'plot_feature_id');
    }

}
