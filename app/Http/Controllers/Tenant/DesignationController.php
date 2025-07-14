<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\Tenant\Designation;
use Illuminate\Http\Request;

class DesignationController extends Controller
{
    public function index(Request $request)
    {
        $designations = Designation::select('id', 'title')
            ->orderBy('title')
            ->paginate(10)
            ->toArray();

        return inertia('TenantPages/Designation/Index', [
            'designations' => $designations,
        ]);
    }

    public function create(Request $request)
    {
        return inertia('TenantPages/Designation/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255|unique:designations,title',
        ]);

        Designation::create([
            'title' => $request->input('title'),
        ]);

        return redirect()->route('designations')->with('success', 'Designation created successfully.');
    }

    public function edit(Request $request, $id)
    {
        $designation = Designation::findOrFail($id);
        return inertia('TenantPages/Designation/Edit', [
            'designation' => $designation->toArray(),
        ]);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'title' => 'required|string|max:255|unique:designations,title,'.$id,
        ]);

        $designation = Designation::findOrFail($id);
        $designation->update([
            'title' => $request->input('title'),
        ]);

        return redirect()->route('designations')->with('success', 'Designation updated successfully.');
    }

    public function destroy(Request $request, $id)
    {
        $designation = Designation::findOrFail($id);
        $designation->delete();

        return redirect()->route('designations')->with('success', 'Designation deleted successfully.');
    }
}
