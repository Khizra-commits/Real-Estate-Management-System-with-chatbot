<?php

namespace Database\Seeders;

use Database\Seeders\tenant\ModuleManagementSeeder;
use Database\Seeders\tenant\AdminSeeder;
use Database\Seeders\tenant\BanksSeeder;
use Database\Seeders\tenant\PermissionSeeder;
use Database\Seeders\tenant\PlotCategoriesSeeder;
use Database\Seeders\tenant\PlotFeaturesSeeder;
use Database\Seeders\tenant\RoleSeeder;
use Database\Seeders\tenant\BlockTypeSeeder;
use Illuminate\Database\Seeder;

class TenantDatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(AdminSeeder::class);
        $this->call(ModuleManagementSeeder::class);
        $this->call(RoleSeeder::class);
        $this->call(PermissionSeeder::class);
        $this->call(PlotCategoriesSeeder::class);
        $this->call(PlotFeaturesSeeder::class);
        $this->call(BanksSeeder::class);
        $this->call(BlockTypeSeeder::class,);
    }
}
