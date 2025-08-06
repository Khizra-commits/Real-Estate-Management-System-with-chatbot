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

class CustomerController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('TenantPages/Customer/Index', [
            'filters' => Request::all('search', 'role'),
            'users' => new UserCollection(
                 User::role('Customer')
                ->with('details')
                ->paginate(50)
            ),
        ]);
    }

    public function create(): Response
    {
        //fetch designations and  department to fill dropdown
        $designations = Designation::select('id', 'title')->get();
        $departments = Department::select('id', 'name')->get();
        return Inertia::render('TenantPages/Customer/Create', [
            'designations' => $designations,
            'departments' => $departments,
        ]);
    }

    public function show(User $user): Response
    {
        return Inertia::render('TenantPages/Customer/Show', [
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
            'blood_group'
        ]));


        if ($request->hasFile('photo')) {
            $path = $request->file('photo')->store('profile_photos', 'public');
            $userData['photo'] = $path;
        }

        // Create user
        $user = new User();
        $user->fill($userData); // Triggers mutator
        $user->save();
        $user->assignRole('Customer');

        // Create user details if any data is provided
        if (!empty($userDetailsData)) {
            $userDetailsData['user_id'] = $user->id;
            UserDetail::create($userDetailsData);
        }

        return Redirect::route('customers')->with('success', 'Customer created.');
    }

    public function edit(User $user): Response
    {
        $designations = Designation::select('id', 'title')->get()->toArray();
        $user = new UserResource($user->load('details'));

        return Inertia::render('TenantPages/Customer/Edit', [
            'user' => $user,
            'designations' => $designations,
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
            'blood_group'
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

        return Redirect::route('customers')->with('success', 'Customer updated.');
    }

    public function destroy(User $user, UserDeleteRequest $request): RedirectResponse
    {
        // Delete user details first (if they exist)
        $user->details()->delete();

        // Then delete the user
        $user->delete();

        return Redirect::back()->with('success', 'Customer deleted.');
    }

    public function restore(User $user): RedirectResponse
    {
        $user->restore();

        return Redirect::back()->with('success', 'Customer restored.');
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
