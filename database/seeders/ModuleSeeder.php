<?php

namespace Database\Seeders;

use App\Models\Module;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ModuleSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('modules')->truncate();
        $modules = [
            ['name' => 'Inventory'],
            ['name' => 'Booking'],
            ['name' => 'Finance'],
            ['name' => 'Reports'],
            ['name' => 'HR'],
        ];

        foreach ($modules as $module) {
            Module::create($module);
        }
    }
}
