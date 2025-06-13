<?php

namespace App\Models\tenant\project_module;

use Illuminate\Database\Eloquent\Model;
use App\Models\tenant\project_module\Block;
use Illuminate\Support\Facades\Cache;

class BlockType extends Model
{
    protected $table = 'block_types';
    protected $fillable = ['name'];

    public function blocks()
    {
        return $this->hasMany(Block::class);
    }

    public static function getBlockTypes()
    {
        return self::select('id', 'name')->get()->toArray() ?: [];
    }

}
