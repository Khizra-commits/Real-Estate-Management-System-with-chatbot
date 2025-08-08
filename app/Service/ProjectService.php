<?php

namespace App\Service;

use Exception;
use Illuminate\Support\Facades\DB;
use App\Models\tenant\project_module\Plot;
use App\Models\tenant\project_module\Block;
use App\Models\tenant\project_module\Project;
use App\Models\tenant\project_module\PlotCategory;

class ProjectService
{
    /**
     * Create a new class instance.
     */
    public function __construct()
    {
        //
    }

    public function fetch_projects()
    {
        $projects = Project::select('id','name')->get();
        return $projects;
    }

   public function fetch_blocks()
    {
        $blocks = Block::with('project:id,name', 'blockType:id,name')
            ->select('id', 'name', 'project_id', 'block_type_id')
            ->get();

        return $blocks->map(function ($block) {
            $block->block_type_name = $block->blockType->name ?? 'N/A';
            $block->project_name = $block->project->name ?? 'N/A';
            return $block;
        });
    }

    public function fetch_plots()
    {
        $plots = Plot::with('project:id,name', 'block:id,name,block_type_id', 'block.blockType', 'plot_category:id,name')->get();

        return $plots->map(function ($plot) {
            $plot->block_type_name = $plot->block->blockType->name ?? 'N/A';
            return $plot;
        });
    }


    public function fetch_single_plot($id)
    {
        $singlePlot = Plot::with('project:id,name', 'block:id,name', 'plot_category:id,name')
                    ->findOrFail($id);

        return $singlePlot;
    }


    public function fetch_plot_categories()
    {
        $plot_categories = PlotCategory::select('id','name')->get();
        return $plot_categories;
    }

    public function fetch_project_inventory()
    {
        $project_inventory = Plot::with(['project:id,name', 'block:id,name', 'plot_category:id,name', 'plot_category:id,name'])->get();
        return $project_inventory;
    }

    public function store_project($name)
    {
        DB::beginTransaction();
        try {
            $project = Project::create([
                'name' => $name,
            ]);

            DB::commit();
            return $project;
        } catch (Exception $e) {
            DB::rollback();
            throw $e;
        }
    }

    public function store_block($name, $project_id, $block_type_id)
    {
        DB::beginTransaction();
        try {
            $block = Block::create([
                'name' => $name,
                'project_id' => $project_id,
                'block_type_id' => $block_type_id
            ]);

            DB::commit();
            return $block;
        } catch (Exception $e) {
            DB::rollback();
            throw $e;
        }
    }

    public function store_plot($plot_data)
    {
        DB::beginTransaction();
        try {
            $isMarla = $plot_data['unit'] === 'marla';
            $size = $isMarla ? $plot_data['marla_quantity'] : $plot_data['size'];

            $total_price = $plot_data['price'] * $size;


            $plot = Plot::create([
                'project_id'        => $plot_data['project_id'],
                'block_id'          => $plot_data['block_id'],
                'plot_category_id'  => $plot_data['plot_category_id'],
                'size' => $plot_data['size'],
                'marla_quantity' => $isMarla ? $plot_data['marla_quantity'] : null,
                'dimension'         => $plot_data['dimension'],
                'street_number'     => $plot_data['street_number'],
                'plot_number'       => $plot_data['plot_number'],
                'reg_number'        => $plot_data['reg_number'],
                'price'             => $plot_data['price'],
                'total_price'       => $total_price,
                'unit'              => $plot_data['unit'],
            ]);

            DB::commit();
            return $plot;
        } catch (Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }
}
