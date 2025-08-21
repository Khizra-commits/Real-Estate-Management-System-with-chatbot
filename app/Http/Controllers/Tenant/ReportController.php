<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Service\AccountsReportService;
use App\Service\BookingReportService;
use App\Service\CollectionReportService;
use App\Service\InventoryReportService;
use App\Service\ProfitLossService;
use App\Service\TrialBalanceService;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
class ReportController extends Controller
{
    public function trialBalanceReport(Request $request)
    {
        $from = $request->input('from');
        $to = $request->input('to');

        $query = TrialBalanceService::getTrialBalanceQuery($from, $to);

        $paginated = $query->paginate(8)->through(function ($row) {
            $row->closing_balance = $row->debit - $row->credit;
            return $row;
        });

        return inertia('TenantPages/Reports/TrialBalanceReport', [
            'trialBalance' => $paginated->toArray(),
        ]);
    }

    public function profitLossReport(Request $request)
    {
        $from = $request->input('from');
        $to = $request->input('to');

        $service = new ProfitLossService($from, $to);
        $report = $service->report()->map->toArray();

        $perPage = 8;
        $page = $request->input('page', 1);
        $items = collect($report);

        $paginated = new LengthAwarePaginator(
            $items->forPage($page, $perPage),
            $items->count(),
            $perPage,
            $page,
            ['path' => url()->current()]
        );

        return inertia('TenantPages/Reports/ProfitLossReport', [
            'profitLoss' => $paginated->toArray(),
            'summary' => $service->summary(),
        ]);
    }

    public function accountsReport(Request $request)
    {
        $from = $request->input('from');
        $to = $request->input('to');

        $accountsReport = AccountsReportService::getAccountsReport($from, $to);

        return inertia('TenantPages/Reports/AccountsReport', [
            'accountsReport' => $accountsReport->toArray(),
        ]);
    }

    public function bookingReport(Request $request)
    {
        $from = $request->input('from');
        $to = $request->input('to');

        $bookingReport = (new BookingReportService())->getBookingReport($from, $to);

        return inertia('TenantPages/Reports/BookingReport', [
            'bookingReport' => $bookingReport->toArray(),
        ]);
    }

    public function inventoryReport(Request $request)
    {
        $from = $request->input('from');
        $to = $request->input('to');

        $inventoryReport = (new InventoryReportService())->getInventoryReport($from, $to);

        return inertia('TenantPages/Reports/InventoryReport', [
            'inventoryReport' => $inventoryReport,
        ]);
    }

    public function collectionReport(Request $request)
    {
        $from = $request->input('from');
        $to = $request->input('to');

        $collectionReport = (new CollectionReportService())->getCollectionReport($from, $to);


        return inertia('TenantPages/Reports/CollectionReport', [
            'collectionReport' => $collectionReport,
        ]);
    }
}
