<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Service\AccountsReportService;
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

        $paginated = $query->paginate(50)->through(function ($row) {
            $row->closing_balance = $row->debit - $row->credit;
            return $row;
        });

        return inertia('TenantPages/Reports/TrialBalanceReport', [
            'trialBalance' => $paginated,
        ]);
    }

    public function profitLossReport(Request $request)
    {
        $from = $request->input('from');
        $to = $request->input('to');

        $service = new ProfitLossService($from, $to);
        $report = $service->report()->map->toArray();

        $perPage = 50;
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
            'profitLoss' => $paginated,
            'summary' => $service->summary(),
        ]);
    }

    public function accountsReport(Request $request)
    {
        $from = $request->input('from');
        $to = $request->input('to');

        $accountsReport = AccountsReportService::getAccountsReport($from, $to);

        return inertia('TenantPages/Reports/AccountsReport', [
            'accountsReport' => $accountsReport,
        ]);
    }
}
