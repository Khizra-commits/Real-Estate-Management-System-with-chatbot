<?php

namespace App\Service;
use App\Models\tenant\project_module\Plot;
class InventoryReportService
{
   public function getInventoryReport(?string $from = null, ?string $to = null)
{
    $query = Plot::with(['block.blockType', 'project']);

    if ($from && $to) {
        $query->whereBetween('created_at', [$from, $to]);
    }

    $plots = $query->paginate(8);
    $plots->transform(function ($plot) {
        $plot->block_type = $plot->block->blockType->name ?? null;
        return $plot;
    });
    return $plots->toArray();
}

}
