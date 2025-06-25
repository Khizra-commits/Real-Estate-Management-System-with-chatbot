<?php
namespace Database\Seeders\tenant;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RoleSeeder extends Seeder
{
    public function run()
    {
        DB::table('roles')->truncate();

        $adminRole = Role::firstOrCreate(['name' => 'Admin', 'guard_name' => 'tenant']);
        $customerRole = Role::firstOrCreate(['name' => 'Customer', 'guard_name' => 'tenant']);
        $employeeRole = Role::firstOrCreate(['name' => 'Employee', 'guard_name' => 'tenant']);

        $adminRole->syncPermissions(Permission::all());

    }
}
