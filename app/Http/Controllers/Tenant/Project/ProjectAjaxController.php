<?php

namespace App\Http\Controllers\Tenant\Project;

use App\Http\Controllers\Controller;
use App\Models\tenant\project_module\Block;
use App\Models\tenant\project_module\Plot;

class ProjectAjaxController extends Controller
{

    public function getBlocks($projectId)
    {
        $blocks = Block::where('project_id', $projectId)->get();
        return response()->json($blocks);
    }

    public function getPlots($blockId)
    {
        $plots = Plot::where('block_id', $blockId)->get();
        return response()->json($plots);
    }

    public function getPlotDetails($plotId)
    {
        $plot = Plot::with('plot_category')->findOrFail($plotId);

        return response()->json([
            'category' => $plot->plot_category,
            'size' => $plot->size,
            'unit' => $plot->unit,
            'dimension' => $plot->dimension,
            'registration_no' => $plot->reg_number,
            'total_price' => $plot->total_price,
        ]);
    }


}
