<?php

namespace App\Models\tenant\project_module;

use Illuminate\Database\Eloquent\Model;
use App\Models\tenant\project_module\Block;
use App\Models\tenant\project_module\Project;
use App\Models\tenant\project_module\PlotCategory;

class Plot extends Model
{
    protected $table = "plots";
    protected $fillable = ['size', 'dimension', 'street_number', 'plot_number', 'reg_number', 'price', 'total_price', 'project_id', 'block_id', 'plot_category_id', 'status', 'unit'];

    protected $casts = [
        'price' => 'double',
        'total_price' => 'double',
        'size' => 'double',
        'status' => 'boolean',
    ];


    public function project() {
        return $this->belongsTo(Project::class);
    }

    public function block() {
        return $this->belongsTo(Block::class);
    }

    public function plot_category() {
        return $this->belongsTo(PlotCategory::class);
    }
}
