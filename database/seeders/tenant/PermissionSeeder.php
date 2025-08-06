<?php
namespace Database\Seeders\tenant;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;

class PermissionSeeder extends Seeder
{
    public function run()
    {
        $permissions = [
            // Inventory Module: CRUD for Project, Block and Plot
            ['name' => 'create project',   'module' => 'Inventory'],
            ['name' => 'read project',     'module' => 'Inventory'],
            ['name' => 'update project',   'module' => 'Inventory'],
            ['name' => 'delete project',   'module' => 'Inventory'],

            ['name' => 'create block',     'module' => 'Inventory'],
            ['name' => 'read block',       'module' => 'Inventory'],
            ['name' => 'update block',     'module' => 'Inventory'],
            ['name' => 'delete block',     'module' => 'Inventory'],

            ['name' => 'create plot',      'module' => 'Inventory'],
            ['name' => 'read plot',        'module' => 'Inventory'],
            ['name' => 'update plot',      'module' => 'Inventory'],
            ['name' => 'delete plot',      'module' => 'Inventory'],

            // Booking Module: CRUD for Plot Booking and Payment Plans
            ['name' => 'create plot booking', 'module' => 'Booking'],
            ['name' => 'read plot booking',   'module' => 'Booking'],
            ['name' => 'update plot booking', 'module' => 'Booking'],
            ['name' => 'delete plot booking', 'module' => 'Booking'],
            ['name' => 'approve plot booking', 'module' => 'Booking'],
            ['name' => 'cancel plot booking', 'module' => 'Booking'],
            ['name' => 'transfer plot booking', 'module' => 'Booking'],

            ['name' => 'view cancelled bookings', 'module' => 'Booking'],
            ['name' => 'approve cancelled booking', 'module' => 'Booking'],
            ['name' => 'read cancelled booking', 'module' => 'Booking'],

            ['name' => 'view transfers', 'module' => 'Booking'],
            ['name' => 'approve transfer', 'module' => 'Booking'],
            ['name' => 'read transfer', 'module' => 'Booking'],

            ['name' => 'create payment plan', 'module' => 'Booking'],
            ['name' => 'read payment plan',   'module' => 'Booking'],
            ['name' => 'update payment plan', 'module' => 'Booking'],
            ['name' => 'delete payment plan', 'module' => 'Booking'],

            // Finance Module: CRUD for Banks, Vouchers and Accounts
            ['name' => 'create bank',    'module' => 'Finance'],
            ['name' => 'read bank',      'module' => 'Finance'],
            ['name' => 'update bank',    'module' => 'Finance'],
            ['name' => 'delete bank',    'module' => 'Finance'],

            ['name' => 'read voucher',   'module' => 'Finance'],
            ['name' => 'approve voucher', 'module' => 'Finance'],
            ['name' => 'deny voucher', 'module' => 'Finance'],

            ['name' => 'create account', 'module' => 'Finance'],
            ['name' => 'read account',   'module' => 'Finance'],
            ['name' => 'update account', 'module' => 'Finance'],
            ['name' => 'delete account', 'module' => 'Finance'],

            // Reports Module: Only View Report Permission
            ['name' => 'view trial balance report',    'module' => 'Reports'],
            ['name' => 'view profit loss report',      'module' => 'Reports'],
            ['name' => 'view accounts report',    'module' => 'Reports'],
            ['name' => 'view booking report',    'module' => 'Reports'],
            ['name' => 'view inventory report',       'module' => 'Reports'],
            ['name' => 'view collection report',    'module' => 'Reports'],

            // HR Module: CRUD for Department, Designation and Employees
            ['name' => 'create department',  'module' => 'HR'],
            ['name' => 'read department',    'module' => 'HR'],
            ['name' => 'update department',  'module' => 'HR'],
            ['name' => 'delete department',  'module' => 'HR'],

            ['name' => 'create designation', 'module' => 'HR'],
            ['name' => 'read designation',   'module' => 'HR'],
            ['name' => 'update designation', 'module' => 'HR'],
            ['name' => 'delete designation', 'module' => 'HR'],

            ['name' => 'create employee',    'module' => 'HR'],
            ['name' => 'read employee',      'module' => 'HR'],
            ['name' => 'update employee',    'module' => 'HR'],
            ['name' => 'delete employee',    'module' => 'HR'],

            // Employee Assign Permission Feature
            ['name' => 'assign permission',  'module' => 'HR'],
        ];

        foreach ($permissions as $permission) {
            Permission::updateOrCreate(
                ['name' => $permission['name']],
                ['module' => $permission['module'], 'guard_name' => 'tenant']
            );
        }

    }
}
