<?php

namespace App\Http\Controllers\Tenant\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class LoginController extends Controller
{
    /**
     * Display the tenant login view.
     */
    public function showLoginForm()
    {
        if (Auth::guard('tenant')->check()) {
            return redirect()->route('tenant.dashboard');
        }
        return Inertia::render('TenantPages/Login');
    }

     /**
     * Handle a login request to the application.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function login(Request $request)
    {
        $validated = $request->validate([
            'email'    => 'required|email',
            'password' => 'required',
        ]);

        // Ensure we are in a tenant context
        if (!tenant()) {
            return back()->withErrors(['email' => 'Tenant not found.']);
        }

        // Attempt authentication
        if (Auth::guard('tenant')->attempt($validated, $request->filled('remember'))) {
            $user = Auth::guard('tenant')->user();

            // Check if the user has the 'Customer' role
            if ($user->hasRole('Customer')) {
                Auth::guard('tenant')->logout(); // Log out immediately
                return back()->withErrors([
                    'email' => 'Customers are not allowed to login from this portal.',
                ]);
            }

            $request->session()->regenerate();
            return redirect()->route('tenant.dashboard');
        }

        return back()->withErrors(['email' => 'Invalid credentials.']);
    }
    /**
     * Log the user out of the application.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function logout(Request $request)
    {
        Auth::guard('tenant')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect()->route('tenant.login');
    }
}
