<?php

namespace Database\Seeders\tenant;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ModuleManagementSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run()
    {

        $tenant = tenant();

        // Get all modules from landlord DB
        $allModules = DB::connection('pgsql')
            ->table('modules')
            ->select('id', 'name')
            ->get();

        // Get IDs of modules assigned to the current tenant
        $assignedModuleIds = DB::connection('pgsql')
            ->table('tenant_modules')
            ->where('tenant_id', $tenant->id)
            ->pluck('module_id')
            ->toArray();

        DB::table('module_management')->truncate();

        // Insert into tenant DB
        foreach ($allModules  as $module) {
            DB::table('module_management')->updateOrInsert(
                ['module_name' => $module->name],
                [
                    'status' => in_array($module->id, $assignedModuleIds) ? 1 : 0,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );
        }
    }
}
