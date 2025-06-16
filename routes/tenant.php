<?php

declare(strict_types=1);

use App\Http\Controllers\Tenant\AccountController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Tenant\DashboardController;
use App\Http\Controllers\Tenant\Auth\LoginController;
use App\Http\Controllers\Tenant\BankController;
use Stancl\Tenancy\Middleware\InitializeTenancyByDomain;
use App\Http\Controllers\Tenant\Project\ProjectController;
use App\Http\Controllers\Tenant\UsersController;
use Stancl\Tenancy\Middleware\PreventAccessFromCentralDomains;
use App\Http\Controllers\Tenant\BookingController;
use App\Http\Controllers\Tenant\DepartmentController;
use App\Http\Controllers\Tenant\DesignationController;
use Inertia\Inertia;
use App\Http\Controllers\Tenant\PaymentPlanController;
use App\Http\Controllers\Tenant\Project\ProjectAjaxController;
use App\Http\Controllers\Tenant\ReportController;
use App\Http\Controllers\Tenant\VoucherController;
use App\Models\Tenant\Department;
use App\Models\Tenant\Designation;

/*
|--------------------------------------------------------------------------
| Tenant Routes
|--------------------------------------------------------------------------
|
| Here you can register the tenant routes for your application.
| These routes are loaded by the TenantRouteServiceProvider.
|
| Feel free to customize them however you want. Good luck!
|
*/

Route::middleware([
    'web',
    InitializeTenancyByDomain::class,
    PreventAccessFromCentralDomains::class,
])->prefix('tenant')->group(function () {
    Route::get('/', function () {
        return 'This is your multi-tenant application. The id of the current tenant is ' . tenant('id');
    });
    // Tenant login routes
    Route::get('/login', [LoginController::class, 'showLoginForm'])->name('tenant.login');
    Route::post('/login', [LoginController::class, 'login'])->name('tenant.login.submit');
    Route::delete('/logout', [LoginController::class, 'logout'])->name('tenant.logout');

    // Tenant dashboard route
    Route::middleware(['auth:tenant'])->group(function () {
        Route::get('/dashboard', [DashboardController::class, 'index'])->name('tenant.dashboard');

        // Users routes
         //---- AJAX routes ----
         Route::get('/users/search-by-cnic', [UsersController::class, 'searchByCnic'])->name('users.search');
         //     --------
        Route::get('users', [UsersController::class, 'index'])->name('users');
        Route::get('users/create', [UsersController::class, 'create'])->name('users.create');
        Route::post('users', [UsersController::class, 'store'])->name('users.store');
        Route::get('users/{user}', [UsersController::class, 'show'])->name('users.show');
        Route::get('users/{user}/edit', [UsersController::class, 'edit'])->name('users.edit');
        Route::put('users/{user}', [UsersController::class, 'update'])->name('users.update');
        Route::delete('users/{user}', [UsersController::class, 'destroy'])->name('users.destroy');
        Route::put('users/{user}/restore', [UsersController::class, 'restore'])->name('users.restore');

        //Assign permissions to user
        Route::get('users/{user}/assign-permissions', [UsersController::class, 'assignPermissionsView'])->name('permissions');
        Route::post('users/{user}/assign-permissions', [UsersController::class, 'assignPermissions'])->name('permissions.assign');

        //department routes
        Route::get('departments', [DepartmentController::class, 'index'])->name('departments');
        Route::get('departments/create', [DepartmentController::class, 'create'])->name('departments.create');
        Route::post('departments', [DepartmentController::class, 'store'])->name('departments.store');
        Route::get('departments/{department}/edit', [DepartmentController::class, 'edit'])->name('departments.edit');
        Route::put('departments/{department}', [DepartmentController::class, 'update'])->name('departments.update');
        Route::delete('departments/{department}', [DepartmentController::class, 'destroy'])->name('departments.destroy');

        //designation routes
        Route::get('designations', [DesignationController::class, 'index'])->name('designations');
        Route::get('designations/create', [DesignationController::class, 'create'])->name('designations.create');
        Route::post('designations', [DesignationController::class, 'store'])->name('designations.store');
        Route::get('designations/{designation}/edit', [DesignationController::class, 'edit'])->name('designations.edit');
        Route::put('designations/{designation}', [DesignationController::class, 'update'])->name('designations.update');
        Route::delete('designations/{designation}', [DesignationController::class, 'destroy'])->name('designations.destroy');
    });

    // Tenant project module route
    Route::middleware(['auth:tenant'])->group(function () {
        //---- AJAX routes ----
        Route::get('/projects/{id}/blocks', [ProjectAjaxController::class, 'getBlocks']);
        Route::get('/blocks/{id}/plots', [ProjectAjaxController::class, 'getPlots']);
        Route::get('/plots/{id}/details', [ProjectAjaxController::class, 'getPlotDetails']);
        //     --------
        Route::get('/project', [ProjectController::class, 'index'])->name('view.project');

        Route::get('/project/create', [ProjectController::class, 'create'])->name('create.project');
        Route::get('/project/list', [ProjectController::class, 'project_list'])->name('project.list');
        Route::get('/project/{id}', [ProjectController::class, 'see_project'])->name('see.project');
        Route::get('/update/project/{id}', [ProjectController::class, 'show_update_project'])->name('show.update.project');
        Route::put('/store/project/{id}', [ProjectController::class, 'update_project'])->name('update.project');
        Route::delete('/delete_project/{id}', [ProjectController::class, 'delete_project'])->name('project.delete');
        Route::post('/project/store', [ProjectController::class, 'storeProject'])->name('store.project');

        Route::get('/block/create', [ProjectController::class, 'create_block'])->name('create.block');
        Route::post('/block/store', [ProjectController::class, 'store_block'])->name('store.block');
        Route::get('/block/list', [ProjectController::class, 'block_list'])->name('block.list');
        Route::get('/block/{id}', [ProjectController::class, 'see_block'])->name('see.block');
        Route::get('/update/block/{id}', [ProjectController::class, 'show_update_block'])->name('show.update.block');
        Route::put('/store/block/{id}', [ProjectController::class, 'update_block'])->name('update.block');
        Route::delete('/delete_block/{id}', [ProjectController::class, 'delete_block'])->name('delete.block');

        Route::get('/plot/create', [ProjectController::class, 'create_plot'])->name('create.plot');
        Route::post('/plot/store', [ProjectController::class, 'store_plot'])->name('store.plot');
        Route::get('/plot/list', [ProjectController::class, 'plot_list'])->name('plot.list');
        Route::get('/update/plot/{id}', [ProjectController::class, 'show_update_plot'])->name('show.update.plot');
        Route::patch('/store/plot/{id}', [ProjectController::class, 'update_plot'])->name('update.plot');
        Route::get('/plot/{id}', [ProjectController::class, 'see_plot'])->name('see.plot');
        Route::delete('/delete_plot/{id}', [ProjectController::class, 'delete_plot'])->name('delete.plot');

        Route::get('/plot_inventory/{id}', [ProjectController::class, 'view_plot_inventory'])->name('plot_inventory.view');
        Route::get('/update_plot_inventory/{id}', [ProjectController::class, 'update_plot_inventory'])->name('plot_inventory.update');
        Route::put('/update_plot_inventory/store/{id}', [ProjectController::class, 'plot_inventory_update_store'])->name('plot_inventory_update.store');
        Route::delete('/delete_plot_inventory/{id}', [ProjectController::class, 'delete_plot_inventory'])->name('plot_inventory.delete');

        // Booking routes
        Route::get('bookings', [BookingController::class, 'index'])->name('bookings');
        Route::get('bookings/create', [BookingController::class, 'create'])->name('bookings.create');
        Route::post('bookings', [BookingController::class, 'store'])->name('bookings.store');
        Route::get('bookings/{booking}', [BookingController::class, 'show'])->name('bookings.show');
        Route::get('bookings/{booking}/edit', [BookingController::class, 'edit'])->name('bookings.edit');
        Route::put('bookings/{booking}', [BookingController::class, 'update'])->name('bookings.update');
        Route::delete('bookings/{booking}', [BookingController::class, 'destroy'])->name('bookings.destroy');
        Route::get('bookings/{id}/application-form', [BookingController::class, 'application_form'])->name('bookings.application-form');

        // Payment plan routes
        Route::get('payment-plans', [PaymentPlanController::class, 'index'])->name('payment-plans');
        Route::get('payment-plans/create', [PaymentPlanController::class, 'create'])->name('payment-plans.create');
        Route::post('payment-plans', [PaymentPlanController::class, 'store'])->name('payment-plans.store');
        Route::get('payment-plans/{payment_plan}/installments', [PaymentPlanController::class, 'showInstallments'])->name('payment-plans.installments');
        Route::get('payment-plans/{payment_plan}/download', [PaymentPlanController::class, 'downlaodPaymentPlan'])->name('payment-plans.download');
        Route::delete('payment-plans/{paymentPlan}', [PaymentPlanController::class, 'destroy'])->name('payment-plans.destroy');

        Route::get('installments/{installment}/pay', [PaymentPlanController::class, 'payView'])->name('installments.pay.view');
        Route::post('installments/{installment}/pay', [PaymentPlanController::class, 'payInstallment'])->name('installments.pay');
        Route::get('installments/{installment}/invoice-or-receipt', [PaymentPlanController::class, 'downloadInvoiceOrReceipt'])->name('installments.invoice-or-receipt');

        //Account routes
        Route::get('accounts', [AccountController::class, 'index'])->name('accounts');
        Route::get('accounts/create', [AccountController::class, 'create'])->name('accounts.create');
        Route::post('accounts', [AccountController::class, 'store'])->name('accounts.store');
        Route::get('accounts/{account}', [AccountController::class, 'show'])->name('accounts.show');
        Route::get('accounts/{account}/edit', [AccountController::class, 'edit'])->name('accounts.edit');
        Route::put('accounts/{account}', [AccountController::class, 'update'])->name('accounts.update');
        Route::delete('accounts/{account}', [AccountController::class, 'destroy'])->name('accounts.destroy');
        Route::get('accounts/{account}/opening-balance', [AccountController::class, 'addopeningBalance'])->name('accounts.opening-balance');
        Route::post('accounts/{account}/opening-balance', [AccountController::class, 'storeOpeningBalance'])->name('accounts.store-opening-balance');

        //Voucher routes
        Route::get('vouchers', [VoucherController::class, 'index'])->name('vouchers');
        Route::post('vouchers/{voucher}/approve', [VoucherController::class, 'approve'])->name('vouchers.approve');
        Route::post('vouchers/{voucher}/deny', [VoucherController::class, 'deny'])->name('vouchers.deny');
        Route::get('vouchers/{voucher}', [VoucherController::class, 'show'])->name('vouchers.show');

        //Bank routes
        Route::get('banks', [BankController::class, 'index'])->name('banks');
        Route::get('banks/create', [BankController::class, 'create'])->name('banks.create');
        Route::post('banks', [BankController::class, 'store'])->name('banks.store');
        Route::get('banks/{bank}/edit', [BankController::class, 'edit'])->name('banks.edit');
        Route::put('banks/{bank}', [BankController::class, 'update'])->name('banks.update');

        // Report routes
        Route::get('trial-balance-report', [ReportController::class, 'trialBalanceReport'])->name('trial-balance-report');
        Route::get('profit-loss-report', [ReportController::class, 'profitLossReport'])->name('profit-loss-report');
        Route::get('accounts-report', [ReportController::class, 'accountsReport'])->name('accounts-report');

    });


});
