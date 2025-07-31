<?php

namespace App\Service;

use App\Models\Tenant\Booking\Booking;
use App\Models\tenant\project_module\Plot;
use Illuminate\Support\Facades\DB;

class InventoryReportService
{
   public function getInventoryReport(?string $from = null, ?string $to = null)
{
    $query = Plot::with(['block', 'project']);

    if ($from && $to) {
        $query->whereBetween('created_at', [$from, $to]);
    }

    $plots = $query->get(); // ← this runs the query

    return $plots->toArray();
}

}
