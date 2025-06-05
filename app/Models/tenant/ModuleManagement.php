<?php
namespace App\Models\Tenant;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ModuleManagement extends Model
{
    use HasFactory;

    protected $connection = 'tenant'; // Ensure it's using tenant DB

    protected $table = 'module_management';

    protected $fillable = ['module_name', 'description', 'status'];
}
