<?php

namespace Database\Seeders\tenant;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PlotFeaturesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('plot_features')->truncate();
        DB::table('plot_features')->insertOrIgnore([
            ['name' => 'Corner Plot', 'price_increase_percentage' => 5],
            ['name' => 'Park Facing', 'price_increase_percentage' => 10],
            ['name' => 'Main Boulevard', 'price_increase_percentage' => 15],
            ['name' => 'Near Mosque', 'price_increase_percentage' => 5],
            ['name' => 'Near School', 'price_increase_percentage' => 5],
            ['name' => 'Near Commercial Area', 'price_increase_percentage' => 10],
        ]);
    }
}
