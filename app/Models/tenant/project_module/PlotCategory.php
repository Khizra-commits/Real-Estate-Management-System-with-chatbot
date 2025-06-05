<?php

namespace App\Models\tenant\project_module;

use Illuminate\Database\Eloquent\Model;
use App\Models\tenant\project_module\Plot;

class PlotCategory extends Model
{
    protected $table = 'plot_categories';
    protected $fillable = ['name'];

    public function plots() {
        return $this->hasMany(Plot::class);
    }
}
