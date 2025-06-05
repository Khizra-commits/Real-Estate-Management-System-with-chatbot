<?php

namespace App\Models\tenant\project_module;

use Illuminate\Database\Eloquent\Model;
use App\Models\tenant\project_module\Plot;
use App\Models\tenant\project_module\Block;

class Project extends Model
{
    protected $table = 'projects';
    protected $fillable = ['name'];

    public function blocks() {
        return $this->hasMany(Block::class);
    }

    public function plots() {
        return $this->hasMany(Plot::class);
    }
}
