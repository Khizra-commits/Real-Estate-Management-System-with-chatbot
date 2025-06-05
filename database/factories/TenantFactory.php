<?php

namespace Database\Factories;

use App\Models\Tenant;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;

class TenantFactory extends Factory
{
    protected $model = Tenant::class;

    public function definition()
    {
        $name = $this->faker->company;
        $dbName = 'tenant_' . strtolower(str_replace(' ', '_', $name));
        $domain = strtolower(str_replace(' ', '', $name)) . '.localhost';

        return [
            'id' => Str::uuid()->toString(),
            'name' => $name,
            'email' => $this->faker->unique()->safeEmail,
            'password' => Hash::make('password123'),
            'database' => $dbName,
        ];
    }

    /**
     * Configure the factory to also create a domain for the tenant.
     */
    public function configure()
    {
        return $this->afterCreating(function (Tenant $tenant) {
            $domain = strtolower(str_replace(' ', '', $tenant->name)) . '.localhost';
            $tenant->domains()->create([
                'domain' => $domain,
            ]);
        });
    }
}
