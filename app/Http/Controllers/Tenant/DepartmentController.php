<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\Tenant\Department;
use App\Models\Tenant\Finance\Bank;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DepartmentController extends Controller
{
    public function index(Request $request)
    {
        $departments = Department::paginate(10);

        return Inertia::render('TenantPages/Department/Index', [
            'departments' => $departments,
        ]);
    }

    public function create(Request $request)
    {
        return Inertia::render('TenantPages/Department/Create', [
            'banks' => Bank::all(),
        ]);

    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'code' => 'required|string|max:255|unique:departments,code',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required',
        ]);

        Department::create($validated);

        return redirect()->route('departments')
            ->with('success', 'Department created successfully.');
    }

    public function edit(Request $request, $id)
    {
        $department = Department::findOrFail($id);

        return Inertia::render('TenantPages/Department/Edit', [
            'department' => $department,
            'banks' => Bank::all(),
        ]);
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'code' => 'required|string|max:255|unique:departments,code,' . $id,
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required',
        ]);

        $department = Department::findOrFail($id);
        $department->update($validated);

        return redirect()->route('departments')
            ->with('success', 'Department updated successfully.');
    }

    public function destroy(Request $request, $id)
    {
        $department = Department::findOrFail($id);
        $department->delete();

        return redirect()->route('departments')
            ->with('success', 'Department deleted successfully.');
    }
}
