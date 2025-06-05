<?php

namespace Database\Seeders;

use App\Models\Module;
use Illuminate\Database\Seeder;

class ModuleSeeder extends Seeder
{
    public function run(): void
    {
        $modules = [
            ['name' => 'Project Management'],
            ['name' => 'Unit Management'],
            ['name' => 'Rental'],
            ['name' => 'Finance'],
            ['name' => 'Budgeting'],
        ];

        foreach ($modules as $module) {
            Module::create($module);
        }
    }
}
