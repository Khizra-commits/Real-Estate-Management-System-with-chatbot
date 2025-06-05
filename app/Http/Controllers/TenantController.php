<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Module;
use App\Models\Tenant;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Auth;
use Database\Seeders\tenant\ModuleManagementSeeder;
use Illuminate\Support\Facades\Cache;

class TenantController extends Controller
{
    public function create()
    {
        $modules = Module::select('id', 'name')->get();
        return Inertia::render('Tenant/Create', [
            'modules' => $modules,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:tenants,name',
            'modules' => 'required|array',
        ]);

        try {

             config(['cache.default' => 'file']); // Force correct cache driver
            Cache::flush(); // optional
            $dbName = 'tenant_' . strtolower(str_replace(' ', '_', $validated['name']));

            $domainSuffix = env('TENANT_DOMAIN_SUFFIX', '.localhost');
            $domain = strtolower(str_replace(' ', '', $validated['name'])) . $domainSuffix;

            $tenant = Tenant::create([
                'id' => Str::uuid()->toString(),
                'name' => $validated['name'],
                'database' => $dbName,
            ]);

            $tenant->domains()->create([
                'domain' => $domain,
            ]);

            $tenant->modules()->attach($validated['modules']);

            // Run the seeder AFTER modules and domain are in place
            Artisan::call('tenants:seed', [
                '--tenants' => [$tenant->getTenantKey()],
                '--class' => 'TenantDatabaseSeeder'
            ]);

            return redirect()->route('tenants.create')->with('success', 'Tenant created successfully!');

        } catch (\Exception $e) {
            \Log::error('Tenant creation failed: ' . $e->getMessage());
            return back()->with('error', 'Failed to create tenant. Please try again.');
        }
    }

    public function edit(Tenant $tenant){
        $modules = Module::select('id', 'name')->get();
        return Inertia::render('Tenant/Edit', [
            'tenant' => $tenant->load('modules'), // load tenant with assigned modules
            'modules' => $modules,
        ]);
    }

    public function update(Tenant $tenant, Request $request){
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:tenants,name,' . $tenant->id,
            'modules' => 'required|array',
        ]);

        try {
            $tenant->update([
                'name' => $validated['name'],
            ]);

            $tenant->modules()->sync($validated['modules']);

            // Run the seeder AFTER modules and domain are in place
            Artisan::call('tenants:seed', [
                '--tenants' => [$tenant->getTenantKey()],
                '--class' => 'Database\\Seeders\\Tenant\\ModuleManagementSeeder'
            ]);
            return redirect()->route('tenants.edit', $tenant)->with('success', 'Tenant updated successfully!');

        } catch (\Exception $e) {
            \Log::error('Tenant update failed: ' . $e->getMessage());
            return back()->with('error', 'Failed to update tenant. Please try again.');
        }
    }

    public function index()
    {
        $authUser = Auth::user();
        if ($authUser) {
            $tenants = Tenant::with('domains', 'modules')->get();

            return Inertia::render('Tenant/Index', [
                'tenants' => $tenants,
                'routes' => [
                    'tenants' => route('tenants'),
                ],
            ]);
        }
    }

    public function destroy(Tenant $tenant)
    {
        $tenant->delete();
        return redirect()->route('tenants')->with('success', 'Tenant deleted successfully.');
    }
}
