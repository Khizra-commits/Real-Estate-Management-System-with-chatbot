<?php

namespace App\Models\Tenant\Booking;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PlotFeature extends Model
{
    use HasFactory;

    protected $fillable = [
        'booking_id',
        'plot_feature_id',
    ];

    public function bookings()
    {
        return $this->belongsToMany(Booking::class, 'booking_feature');
    }


}
