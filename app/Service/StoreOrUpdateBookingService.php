<?php
namespace App\Service;

use App\Models\Tenant\Booking\Booking;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
class StoreOrUpdateBookingService
{
    public function handle(array $validated, ?Booking $booking = null): Booking
    {
        return DB::transaction(function () use ($validated, $booking) {

            $data = Arr::except($validated, ['selected_features', 'feature_charges']);
            $booking = $booking
                ? tap($booking)->update($data)
                : Booking::create($data);

            $booking->features()->sync($validated['selected_features'] ?? []);

            return $booking;
        });

    }
}
