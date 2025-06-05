<?php
namespace Database\Seeders\tenant;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class AdminSeeder extends Seeder
{
    public function run()
    {
        // Seed Default User for Tenant
        DB::table('users')->updateOrInsert(
            [ 'email' => 'admin@tenant.com' ], // <-- this is the search condition
            [
                'name' => 'Tenant Admin',
                'password' => bcrypt('admin123'),
                'created_at' => now(),
                'updated_at' => now(),
            ]
        );

    }
}
