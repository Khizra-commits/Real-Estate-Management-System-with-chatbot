<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Requests\UserDeleteRequest;
use App\Http\Requests\UserStoreRequest;
use App\Http\Requests\UserUpdateRequest;
use App\Http\Resources\UserCollection;
use App\Http\Resources\UserResource;
use App\Http\Controllers\Controller;
use App\Models\Tenant\Department;
use App\Models\Tenant\Designation;
use App\Models\Tenant\User;
use App\Models\Tenant\UserDetail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Request;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class UsersController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('TenantPages/Users/Index', [
            'filters' => Request::all('search', 'role'),
            'users' => new UserCollection(
                User::with('details')
                    ->whereDoesntHave('roles', function ($query) {
                        $query->where('name', 'Customer');
                    })
                    ->paginate(50)
            ),
        ]);
    }

    public function create(): Response
    {
        //fetch designations and  department to fill dropdown
        $designations = Designation::all();
        $departments = Department::all();
        return Inertia::render('TenantPages/Users/Create', [
            'designations' => $designations,
            'departments' => $departments,
        ]);
    }

    public function show(User $user): Response
    {
        return Inertia::render('TenantPages/Users/Show', [
            'user' => new UserResource($user->load('details')),
        ]);
    }

    public function store(UserStoreRequest $request): RedirectResponse
    {
        $validatedData = $request->validated();

        // Separate user and user details data
        $userData = array_intersect_key($validatedData, array_flip([
            'name', 'email', 'password', 'photo'
        ]));

        $userDetailsData = array_intersect_key($validatedData, array_flip([
            'cnic_no', 'father_name', 'gender', 'marital_status', 'contact_no',
            'other_contact_no', 'date_of_birth', 'permanent_address',
            'temporary_address', 'nationality', 'passport_no', 'designation_id',
            'department_id', 'joining_date', 'blood_group', 'salary_mode', 'cv',
            'experience_certificate', 'degree_certificate'
        ]));


        if ($request->hasFile('photo')) {
            $path = $request->file('photo')->store('profile_photos', 'public');
            $userData['photo'] = $path;
        }
        if ($request->hasFile('cv')) {
            $path = $request->file('cv')->store('cv', 'public');
            $userDetailsData['cv'] = $path;
        }
        if ($request->hasFile('experience_certificate')) {
            $path = $request->file('experience_certificate')->store('experience_certificates', 'public');
            $userDetailsData['experience_certificate'] = $path;
        }
        if ($request->hasFile('degree_certificate')) {
            $path = $request->file('degree_certificate')->store('degree_certificates', 'public');
            $userDetailsData['degree_certificate'] = $path;
        }

        // Create user
        $user = new User();
        $user->fill($userData); // Triggers mutator
        $user->save();
        $user->assignRole('Employee');

        // Create user details if any data is provided
        if (!empty($userDetailsData)) {
            $userDetailsData['user_id'] = $user->id;
            UserDetail::create($userDetailsData);
        }

        return Redirect::route('users')->with('success', 'User created.');
    }

    public function edit(User $user): Response
    {
        $designations = Designation::select('id', 'title')->get()->toArray();
        $departments = Department::select('id', 'name')->get()->toArray();
        $user = new UserResource($user->load('details'));

        return Inertia::render('TenantPages/Users/Edit', [
            'user' => $user,
            'designations' => $designations,
            'departments' => $departments,
        ]);
    }

    public function update(User $user, UserUpdateRequest $request): RedirectResponse
    {
        $validatedData = $request->validated();

        // Separate user and user details data
        $userData = array_intersect_key($validatedData, array_flip([
            'name', 'email', 'password', 'photo', 'owner'
        ]));

        $userDetailsData = array_intersect_key($validatedData, array_flip([
            'cnic_no', 'father_name', 'gender', 'marital_status', 'contact_no',
            'other_contact_no', 'date_of_birth', 'permanent_address',
            'temporary_address', 'nationality', 'passport_no', 'designation_id',
            'department_id', 'joining_date', 'blood_group', 'salary_mode', 'cv',
            'experience_certificate', 'degree_certificate'
        ]));

        // Update user
        $user->update($userData);

        // Update or create user details
        if (!empty($userDetailsData)) {
            $user->details()->updateOrCreate(
                ['user_id' => $user->id],
                $userDetailsData
            );
        }

        return Redirect::route('users')->with('success', 'User updated.');
    }

    public function destroy(User $user, UserDeleteRequest $request): RedirectResponse
    {
        // Delete user details first (if they exist)
        $user->details()->delete();

        // Then delete the user
        $user->delete();

        return Redirect::back()->with('success', 'User deleted.');
    }

    public function restore(User $user): RedirectResponse
    {
        $user->restore();

        return Redirect::back()->with('success', 'User restored.');
    }

    public function assignPermissionsView(User $user)
    {
        return Inertia::render('TenantPages/Users/AssignPermissions', [
            'user' => $user,
            'permissions' => Permission::all(['id', 'name', 'module']),
            'assignedPermissions' => $user->getPermissionNames()->toArray(),
        ]);

    }
    public function assignPermissions(User $user)
    {
        $permissions = Request::input('permissions', []);

        validator(['permissions' => $permissions], [
            'permissions' => ['array'],
            'permissions.*' => ['exists:permissions,name'],
        ])->validate();

        $user->syncPermissions($permissions);

        return redirect()->route('users')->with('success', 'Permissions assigned successfully.');
    }

    public function searchByCnic()
    {
        $cnic = Request::input('cnic');

        $userDetail = UserDetail::where('cnic_no', $cnic)->first();

        if (!$userDetail || !$userDetail->user) {
            return response()->json(['user' => null]);
        }

        return response()->json([
            'user' => [
                'id' => $userDetail->user->id,
                'name' => $userDetail->user->name,
            ],
        ]);
    }

}
