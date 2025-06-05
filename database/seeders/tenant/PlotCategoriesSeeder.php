<?php

namespace Database\Seeders\tenant;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PlotCategoriesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('plot_categories')->insertOrIgnore([
            ['name' => 'Commercial'],
            ['name' => 'Residential'],
        ]);
    }
}
