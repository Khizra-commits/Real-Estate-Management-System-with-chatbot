<?php
namespace Database\Seeders\tenant;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;

class PermissionSeeder extends Seeder
{
    public function run()
    {
        $permissions = [
            // Project Management Module
            [
                'name' => 'create project',
                'module' => 'Project Management',
            ],
            [
                'name' => 'edit project',
                'module' => 'Project Management',
            ],
            [
                'name' => 'delete project',
                'module' => 'Project Management',
            ],
            [
                'name' => 'view project',
                'module' => 'Project Management',
            ],

        ];

        foreach ($permissions as $permission) {
            Permission::updateOrCreate(
                ['name' => $permission['name']],
                ['module' => $permission['module'], 'guard_name' => 'tenant']
            );
        }
    }
}
