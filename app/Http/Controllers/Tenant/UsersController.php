<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Requests\UserDeleteRequest;
use App\Http\Requests\UserStoreRequest;
use App\Http\Requests\UserUpdateRequest;
use App\Http\Resources\UserCollection;
use App\Http\Resources\UserResource;
use App\Http\Controllers\Controller;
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
                User::with('roles')
                    ->orderByName()
                    ->filter(Request::only('search', 'role'))
                    ->paginate()
                    ->appends(Request::all())
            ),
            'roles' => Role::all(['id', 'name']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('TenantPages/Users/Create');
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
            'cnic', 'father_name', 'gender', 'marital_status', 'contact_no',
            'other_contact_no', 'date_of_birth', 'permanent_address',
            'temporary_address', 'nationality', 'passport_no', 'occupation'
        ]));

        // Create user
        $user = User::create($userData);

        // Create user details if any data is provided
        if (!empty($userDetailsData)) {
            $userDetailsData['user_id'] = $user->id;
            UserDetail::create($userDetailsData);
        }

        return Redirect::route('users')->with('success', 'User created.');
    }

    public function edit(User $user): Response
    {
        return Inertia::render('TenantPages/Users/Edit', [
            'user' => new UserResource($user->load('details')),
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
            'cnic', 'father_name', 'gender', 'marital_status', 'contact_no',
            'other_contact_no', 'date_of_birth', 'permanent_address',
            'temporary_address', 'nationality', 'passport_no', 'occupation'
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

        $userDetail = UserDetail::where('cnic', $cnic)->first();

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
