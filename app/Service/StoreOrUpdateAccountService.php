<?php

namespace App\Service;

use App\Models\Tenant\Finance\Account;

class StoreOrUpdateAccountService
{
    public function handle(array $data, $account = null): void
    {
        if ($account) {
            if ($data['nature'] !== $account->nature) {
                $data['code'] = Account::generateCode($data['nature']);
            } else {
                $data['code'] = $account->code;
            }

            $account->update($data);
        } else {
            $data['code'] = Account::generateCode($data['nature']);
            Account::create($data);
        }
    }

}
