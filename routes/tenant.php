<?php

declare(strict_types=1);

use App\Http\Controllers\LLMQueryController;
use App\Http\Controllers\LogController;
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
use App\Http\Controllers\Tenant\CancelBookingController;
use App\Http\Controllers\Tenant\CustomerController;
use App\Http\Controllers\Tenant\DepartmentController;
use App\Http\Controllers\Tenant\DesignationController;
use App\Http\Controllers\Tenant\PaymentPlanController;
use App\Http\Controllers\Tenant\Project\ProjectAjaxController;
use App\Http\Controllers\Tenant\ReportController;
use App\Http\Controllers\Tenant\TransferBookingController;
use App\Http\Controllers\Tenant\VoucherController;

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

        // Employees routes
         //---- AJAX routes ----
         Route::get('/users/search-by-cnic', [UsersController::class, 'searchByCnic'])->name('users.search');
         //     --------
        Route::get('users', [UsersController::class, 'index'])->name('users');
        Route::get('users/create', [UsersController::class, 'create'])->name('users.create')->middleware('permission:create employee');
        Route::post('users', [UsersController::class, 'store'])->name('users.store')->middleware('permission:create employee');
        Route::get('users/{user}', [UsersController::class, 'show'])->name('users.show')->middleware('permission:read employee');
        Route::get('users/{user}/edit', [UsersController::class, 'edit'])->name('users.edit')->middleware('permission:update employee');
        Route::put('users/{user}', [UsersController::class, 'update'])->name('users.update')->middleware('permission:update employee');
        Route::delete('users/{user}', [UsersController::class, 'destroy'])->name('users.destroy')->middleware('permission:delete employee');
        Route::put('users/{user}/restore', [UsersController::class, 'restore'])->name('users.restore')->middleware('permission:update employee');

        //Assign permissions to employee
        Route::get('users/{user}/assign-permissions', [UsersController::class, 'assignPermissionsView'])->name('permissions');
        Route::post('users/{user}/assign-permissions', [UsersController::class, 'assignPermissions'])->name('permissions.assign');

        //department routes
        Route::get('departments', [DepartmentController::class, 'index'])->name('departments')->middleware('permission:read department');
        Route::get('departments/create', [DepartmentController::class, 'create'])->name('departments.create')->middleware('permission:create department');
        Route::post('departments', [DepartmentController::class, 'store'])->name('departments.store')->middleware('permission:create department');
        Route::get('departments/{department}/edit', [DepartmentController::class, 'edit'])->name('departments.edit')->middleware('permission:update department');
        Route::put('departments/{department}', [DepartmentController::class, 'update'])->name('departments.update')->middleware('permission:update department');
        Route::delete('departments/{department}', [DepartmentController::class, 'destroy'])->name('departments.destroy')->middleware('permission:delete department');

        //designation routes
        Route::get('designations', [DesignationController::class, 'index'])->name('designations')->middleware('permission:read designation');
        Route::get('designations/create', [DesignationController::class, 'create'])->name('designations.create')->middleware('permission:create designation');
        Route::post('designations', [DesignationController::class, 'store'])->name('designations.store')->middleware('permission:create designation');
        Route::get('designations/{designation}/edit', [DesignationController::class, 'edit'])->name('designations.edit')->middleware('permission:update designation');
        Route::put('designations/{designation}', [DesignationController::class, 'update'])->name('designations.update')->middleware('permission:update designation');
        Route::delete('designations/{designation}', [DesignationController::class, 'destroy'])->name('designations.destroy')->middleware('permission:delete designation');
    });

    // Tenant project module route
    Route::middleware(['auth:tenant'])->group(function () {
        //---- AJAX routes ----
        Route::get('/projects/{id}/blocks', [ProjectAjaxController::class, 'getBlocks']);
        Route::get('/blocks/{id}/plots', [ProjectAjaxController::class, 'getPlots']);
        Route::get('/plots/{id}/details', [ProjectAjaxController::class, 'getPlotDetails']);
        //     --------
        Route::get('/project', [ProjectController::class, 'index'])->name('view.project')->middleware('permission:read project');
        Route::get('/project/create', [ProjectController::class, 'create'])->name('create.project')->middleware('permission:create project');
        Route::get('/project/list', [ProjectController::class, 'project_list'])->name('project.list')->middleware('permission:read project');
        Route::get('/project/{id}', [ProjectController::class, 'see_project'])->name('see.project')->middleware('permission:read project');
        Route::get('/update/project/{id}', [ProjectController::class, 'show_update_project'])->name('show.update.project')->middleware('permission:update project');
        Route::put('/store/project/{id}', [ProjectController::class, 'update_project'])->name('update.project')->middleware('permission:update project');
        Route::delete('/delete_project/{id}', [ProjectController::class, 'delete_project'])->name('project.delete')->middleware('permission:delete project');
        Route::post('/project/store', [ProjectController::class, 'storeProject'])->name('store.project')->middleware('permission:create project');

        Route::get('/block/create', [ProjectController::class, 'create_block'])->name('create.block')->middleware('permission:create block');
        Route::post('/block/store', [ProjectController::class, 'store_block'])->name('store.block')->middleware('permission:create block');
        Route::get('/block/list', [ProjectController::class, 'block_list'])->name('block.list')->middleware('permission:read block');
        Route::get('/block/{id}', [ProjectController::class, 'see_block'])->name('see.block')->middleware('permission:read block');
        Route::get('/update/block/{id}', [ProjectController::class, 'show_update_block'])->name('show.update.block')->middleware('permission:update block');
        Route::put('/store/block/{id}', [ProjectController::class, 'update_block'])->name('update.block')->middleware('permission:update block');
        Route::delete('/delete_block/{id}', [ProjectController::class, 'delete_block'])->name('delete.block')->middleware('permission:delete block');

        Route::get('/plot/create', [ProjectController::class, 'create_plot'])->name('create.plot')->middleware('permission:create plot');
        Route::post('/plot/store', [ProjectController::class, 'store_plot'])->name('store.plot')->middleware('permission:create plot');
        Route::get('/plot/list', [ProjectController::class, 'plot_list'])->name('plot.list')->middleware('permission:read plot');
        Route::get('/update/plot/{id}', [ProjectController::class, 'show_update_plot'])->name('show.update.plot')->middleware('permission:update plot');
        Route::patch('/store/plot/{id}', [ProjectController::class, 'update_plot'])->name('update.plot')->middleware('permission:update plot');
        Route::get('/plot/{id}', [ProjectController::class, 'see_plot'])->name('see.plot')->middleware('permission:read plot');
        Route::delete('/delete_plot/{id}', [ProjectController::class, 'delete_plot'])->name('delete.plot')->middleware('permission:delete plot');

        Route::get('/plot_inventory/{id}', [ProjectController::class, 'view_plot_inventory'])->name('plot_inventory.view')->middleware('permission:read plot');
        Route::get('/update_plot_inventory/{id}', [ProjectController::class, 'update_plot_inventory'])->name('plot_inventory.update')->middleware('permission:update plot');
        Route::put('/update_plot_inventory/store/{id}', [ProjectController::class, 'plot_inventory_update_store'])->name('plot_inventory_update.store')->middleware('permission:update plot');
        Route::delete('/delete_plot_inventory/{id}', [ProjectController::class, 'delete_plot_inventory'])->name('plot_inventory.delete')->middleware('permission:delete plot');

        // Booking routes
        Route::get('bookings', [BookingController::class, 'index'])->name('bookings')->middleware('permission:read plot booking');
        Route::get('bookings/create', [BookingController::class, 'create'])->name('bookings.create')->middleware('permission:create plot booking');
        Route::post('bookings', [BookingController::class, 'store'])->name('bookings.store')->middleware('permission:create plot booking');
        Route::get('bookings/{booking}', [BookingController::class, 'show'])->name('bookings.show')->middleware('permission:read plot booking');
        Route::get('bookings/{booking}/edit', [BookingController::class, 'edit'])->name('bookings.edit')->middleware('permission:update plot booking');
        Route::put('bookings/{booking}', [BookingController::class, 'update'])->name('bookings.update')->middleware('permission:update plot booking');
        Route::delete('bookings/{booking}', [BookingController::class, 'destroy'])->name('bookings.destroy')->middleware('permission:delete plot booking');
        Route::get('bookings/{id}/application-form', [BookingController::class, 'application_form'])->name('bookings.application-form');
        Route::get('bookings/{id}/customer-summary', [BookingController::class, 'customerSummary'])->name('bookings.customer-summary')->middleware('permission:read plot booking');

        Route::get('bookings/{booking}/cancel', [BookingController::class, 'cancelBookingForm'])->name('bookings.cancel')->middleware('permission:cancel plot booking');
        Route::post('bookings/{booking}/cancel', [BookingController::class, 'cancelBooking'])->name('bookings.cancel.submit')->middleware('permission:cancel plot booking');

        Route::get('bookings/{booking}/transfer', [BookingController::class, 'transferBookingForm'])->name('bookings.transfer')->middleware('permission:transfer plot booking');
        Route::post('bookings/{booking}/transfer', [BookingController::class, 'transferBooking'])->name('bookings.transfer.submit')->middleware('permission:transfer plot booking');

        //Cancel Booking routes
        Route::get('cancel-bookings', [CancelBookingController::class, 'index'])->name('cancel-bookings')->middleware('permission:view cancelled bookings');
        Route::post('cancel-bookings/{cancelBooking}/approve', [CancelBookingController::class, 'approve'])->name('cancel-bookings.approve')->middleware('permission:approve cancelled booking');
        Route::get('cancel-bookings/{cancelBooking}', [CancelBookingController::class, 'show'])->name('cancel-bookings.show')->middleware('permission:read cancelled booking');

        //Transfer Booking routes
        Route::get('transfer-bookings', [TransferBookingController::class, 'index'])->name('transfer-bookings')->middleware('permission:view transfers');
        Route::post('transfer-bookings/{transferBooking}/approve', [TransferBookingController::class, 'approve'])->name('transfer-bookings.approve')->middleware('permission:approve transfer');
        Route::get('transfer-bookings/{transferBooking}', [TransferBookingController::class, 'show'])->name('transfer-bookings.show')->middleware('permission:read transfer');

        // Payment plan routes
        Route::get('payment-plans', [PaymentPlanController::class, 'index'])->name('payment-plans')->middleware('permission:read payment plan');
        Route::get('payment-plans/create', [PaymentPlanController::class, 'create'])->name('payment-plans.create')->middleware('permission:create payment plan');
        Route::post('payment-plans', [PaymentPlanController::class, 'store'])->name('payment-plans.store')->middleware('permission:create payment plan');
        Route::get('payment-plans/{payment_plan}/installments', [PaymentPlanController::class, 'showInstallments'])->name('payment-plans.installments')->middleware('permission:read payment plan');
        Route::get('payment-plans/{payment_plan}/download', [PaymentPlanController::class, 'downloadPaymentPlan'])->name('payment-plans.download')->middleware('permission:read payment plan');
        Route::delete('payment-plans/{paymentPlan}', [PaymentPlanController::class, 'destroy'])->name('payment-plans.destroy')->middleware('permission:delete payment plan');

        Route::get('installments/{installment}/pay', [PaymentPlanController::class, 'payView'])->name('installments.pay.view');
        Route::post('installments/{installment}/pay', [PaymentPlanController::class, 'payInstallment'])->name('installments.pay');
        Route::get('installments/{installment}/invoice-or-receipt', [PaymentPlanController::class, 'downloadInvoiceOrReceipt'])->name('installments.invoice-or-receipt');

        //Customer routes
        Route::get('customers', [CustomerController::class, 'index'])->name('customers')->middleware('permission:read employee');
        Route::get('customers/create', [CustomerController::class, 'create'])->name('customers.create')->middleware('permission:create employee');
        Route::post('customers', [CustomerController::class, 'store'])->name('customers.store')->middleware('permission:create employee');
        Route::get('customers/{user}', [CustomerController::class, 'show'])->name('customers.show')->middleware('permission:read employee');
        Route::get('customers/{user}/edit', [CustomerController::class, 'edit'])->name('customers.edit')->middleware('permission:update employee');
        Route::put('customers/{user}', [CustomerController::class, 'update'])->name('customers.update')->middleware('permission:update employee');
        Route::delete('customers/{user}', [CustomerController::class, 'destroy'])->name('customers.destroy')->middleware('permission:delete employee');

        //Account routes
        Route::get('accounts', [AccountController::class, 'index'])->name('accounts')->middleware('permission:read account');
        Route::get('accounts/create', [AccountController::class, 'create'])->name('accounts.create')->middleware('permission:create account');
        Route::post('accounts', [AccountController::class, 'store'])->name('accounts.store')->middleware('permission:create account');
        Route::get('accounts/{account}', [AccountController::class, 'show'])->name('accounts.show')->middleware('permission:read account');
        Route::get('accounts/{account}/edit', [AccountController::class, 'edit'])->name('accounts.edit')->middleware('permission:update account');
        Route::put('accounts/{account}', [AccountController::class, 'update'])->name('accounts.update')->middleware('permission:update account');
        Route::delete('accounts/{account}', [AccountController::class, 'destroy'])->name('accounts.destroy')->middleware('permission:delete account');
        Route::get('accounts/{account}/opening-balance', [AccountController::class, 'addopeningBalance'])->name('accounts.opening-balance')->middleware('permission:update account');
        Route::post('accounts/{account}/opening-balance', [AccountController::class, 'storeOpeningBalance'])->name('accounts.store-opening-balance')->middleware('permission:create account');

        //Voucher routes
        Route::get('vouchers', [VoucherController::class, 'index'])->name('vouchers')->middleware('permission:read voucher');
        Route::get('vouchers/create', [VoucherController::class, 'create'])->name('vouchers.create');
        Route::post('vouchers', [VoucherController::class, 'store'])->name('vouchers.store');
        Route::post('vouchers/{voucher}/approve', [VoucherController::class, 'approve'])->name('vouchers.approve')->middleware('permission:approve voucher');
        Route::post('vouchers/{voucher}/deny', [VoucherController::class, 'deny'])->name('vouchers.deny')->middleware('permission:deny voucher');
        Route::get('vouchers/{voucher}', [VoucherController::class, 'show'])->name('vouchers.show')->middleware('permission:read voucher');

        //Bank routes
        Route::get('banks', [BankController::class, 'index'])->name('banks')->middleware('permission:read bank');
        Route::get('banks/create', [BankController::class, 'create'])->name('banks.create')->middleware('permission:create bank');
        Route::post('banks', [BankController::class, 'store'])->name('banks.store')->middleware('permission:create bank');
        Route::get('banks/{bank}/edit', [BankController::class, 'edit'])->name('banks.edit')->middleware('permission:update bank');
        Route::put('banks/{bank}', [BankController::class, 'update'])->name('banks.update')->middleware('permission:update bank');

        // Report routes
        Route::get('trial-balance-report', [ReportController::class, 'trialBalanceReport'])->name('trial-balance-report')->middleware('permission:view trial balance report');
        Route::get('profit-loss-report', [ReportController::class, 'profitLossReport'])->name('profit-loss-report')->middleware('permission:view profit loss report');
        Route::get('accounts-report', [ReportController::class, 'accountsReport'])->name('accounts-report')->middleware('permission:view accounts report');
        Route::get('booking-report', [ReportController::class, 'bookingReport'])->name('booking-report')->middleware('permission:view booking report');
        Route::get('inventory-report', [ReportController::class, 'inventoryReport'])->name('inventory-report')->middleware('permission:view inventory report');
        Route::get('collection-report', [ReportController::class, 'collectionReport'])->name('collection-report')->middleware('permission:view collection report');

        //LLM Query routes
        Route::get('/llm-query', [LLMQueryController::class, 'index'])->name('llm.query');
        Route::post('/llm-query', [LLMQueryController::class, 'run'])->name('llm.query.run');
        Route::get('/llm-query/test', [LLMQueryController::class, 'groqTest'])->name('llm.query.test');

        //Logs routes
        Route::get('logs', [LogController::class, 'index'])->name('logs');
    });
});
