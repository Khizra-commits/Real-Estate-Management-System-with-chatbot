<?php
namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\Tenant\Finance\Transaction;
use App\Service\ApproveOrDenyVoucherService;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;

class VoucherController extends Controller
{
    public function index()
    {
        $vouchers = Transaction::with('journals')->paginate(10);

        return Inertia::render('TenantPages/Voucher/Index', [
            'vouchers' => $vouchers->toArray(),
        ]);
    }

    public function approve($id, ApproveOrDenyVoucherService $service)
    {
        try {
            $service->approve($id);
            return back()->with('success', 'Voucher approved successfully.');
        } catch (\Throwable $e) {
            Log::error('Error approving voucher: ' . $e->getMessage());
            return back()->with('error', 'Failed to approve voucher: ' . $e->getMessage());
        }
    }

    public function deny($id, ApproveOrDenyVoucherService $service)
    {
        try {
            $service->reject($id);
            return back()->with('success', 'Voucher rejected successfully.');
        } catch (\Throwable $e) {
            Log::error('Error rejecting voucher: ' . $e->getMessage());
            return back()->with('error', 'Failed to reject voucher: ' . $e->getMessage());
        }
    }
}
