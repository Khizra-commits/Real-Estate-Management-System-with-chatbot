<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\Tenant\Finance\Bank;
use Illuminate\Http\Request;

class BankController extends Controller
{
    public function index()
    {
        $banks = Bank::paginate(50);
        return inertia('TenantPages/Bank/Index',
            [
                'banks' => $banks->toArray(),
            ]
        );
    }

    public function create()
    {
        return inertia('TenantPages/Bank/Create');
    }

    public function store()
    {
        $data = request()->validate([
            'title' => 'required|string|max:255',
            'account_no' => 'required|string|max:255',
            'branch_code' => 'required|string|max:255',
            'swift_code' => 'string|max:255|nullable',
            'bank_name' => 'required|string|max:255',
            'location' => 'required|string|max:255',
        ]);

        Bank::create($data);

        return redirect()->route('banks')->with('success', 'Bank created successfully.');
    }

    public function edit(Bank $bank)
    {
        $bank = Bank::findOrFail($bank->id);
        if (!$bank) {
            return redirect()->route('banks')->with('error', 'Bank not found.');
        }
        return inertia('TenantPages/Bank/Edit', [
            'bank' => $bank,
        ]);
    }

    public function update(Request $request, Bank $bank)
    {
        $data = request()->validate([
            'title' => 'required|string|max:255',
            'account_no' => 'required|string|max:255',
            'branch_code' => 'required|string|max:255',
            'swift_code' => 'string|max:255|nullable',
            'bank_name' => 'required|string|max:255',
            'location' => 'required|string|max:255',
        ]);

        $bank->update($data);

        return redirect()->route('banks')->with('success', 'Bank updated successfully.');
    }

}
