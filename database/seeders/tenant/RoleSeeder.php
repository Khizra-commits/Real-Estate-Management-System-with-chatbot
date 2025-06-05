<?php
namespace Database\Seeders\tenant;

use App\Models\Tenant\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RoleSeeder extends Seeder
{
    public function run()
    {
        $adminRole = Role::firstOrCreate(['name' => 'Admin', 'guard_name' => 'tenant']);
        $customerRole = Role::firstOrCreate(['name' => 'Customer', 'guard_name' => 'tenant']);
        $vendorRole = Role::firstOrCreate(['name' => 'Vendor', 'guard_name' => 'tenant']);

        // $adminRole->syncPermissions(Permission::all());

    }
}
