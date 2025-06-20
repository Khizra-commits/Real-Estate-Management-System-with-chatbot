<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SuperAdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('users')->truncate();
        User::factory()->create([
            'name' => 'John Doe',
            'email' => 'estatech@gmail.com',
            'password' => bcrypt('secret'),
            'owner' => true,
        ]);
    }
}
