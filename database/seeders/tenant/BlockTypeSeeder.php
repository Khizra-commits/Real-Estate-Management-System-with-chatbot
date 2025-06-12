<?php

namespace Database\Seeders\tenant;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BlockTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('block_types')->insertOrIgnore([
            ['name' => 'Sector'],
            ['name' => 'Tower'],
            ['name' => 'Block'],
        ]);
    }
}
