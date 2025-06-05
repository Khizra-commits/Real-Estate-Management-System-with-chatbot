<?php

namespace App\Models\tenant\project_module;

use Illuminate\Database\Eloquent\Model;
use App\Models\tenant\project_module\Plot;
use App\Models\tenant\project_module\Project;

class Block extends Model
{
    protected $table = 'blocks';
    protected $fillable = ['name', 'project_id'];

    public function project() {
        return $this->belongsTo(Project::class);
    }

    public function plots() {
        return $this->hasMany(Plot::class);
    }
}
