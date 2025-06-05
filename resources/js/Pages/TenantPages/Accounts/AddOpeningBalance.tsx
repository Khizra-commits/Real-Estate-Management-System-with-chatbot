import { Link, useForm, usePage, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import SelectInput from '@/Components/Form/SelectInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import React, { useState, useEffect } from 'react';

interface Props {
  financial_years: any;
  account: any;
}

const AddOpeningBalance = () => {
    const { account, financial_years } = usePage<Props>().props;
    const { data, setData, errors, post, processing, reset } = useForm({
        account_id: account.id,
        name: account.name,
        financial_year: '',
        opening_balance: '',
    });

    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      post(route('accounts.store-opening-balance', data.account_id), {
        onSuccess: () => reset(),
      });
    };

    return (
        <div>
            <div>
                <h1 className="mb-6 text-2xl font-bold">
                    <Link
                        href={route('accounts')}
                        className="text-[#00648E] hover:text-[#0076A8]"
                    >
                        Accounts
                    </Link>
                    <span className="font-medium text-indigo-600"> /</span> Add Opening Balance
                </h1>
            </div>
            <div className="max-w-5xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
                <form onSubmit={submit}>
                    <div className="grid gap-6 p-6 lg:grid-cols-3">

                        <FieldGroup label="Account Name *" name="name">
                          <TextInput
                            name="name"
                            required
                            value={data.name}
                            disabled
                          />
                        </FieldGroup>

                        <FieldGroup label="Financial Year *" name="financial_year">
                          <SelectInput
                            name="financial_year"
                            required
                            options={[
                              { value: '', label: 'Select Financial Year' },
                              ...financial_years.map((year: any) => ({ value: year.id, label: year.name }))
                            ]}
                            onChange={(e) => setData('financial_year', e.target.value)}
                          />
                        </FieldGroup>

                        <FieldGroup label="Opening Balance *" name="opening_balance">
                          <TextInput
                            name="opening_balance"
                            required
                            value={data.opening_balance} // Bind the value to the useForm data
                            onChange={(e) => setData('opening_balance', e.target.value)} // Update opening_balance
                          />
                        </FieldGroup>
                    </div>

                    <div className="flex items-center justify-end px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <LoadingButton
                            loading={processing}
                            type="submit"
                            className="btn-indigo"
                        >
                            Add
                        </LoadingButton>
                    </div>
                </form>
            </div>
        </div>
    );
};

/**
 * Persistent Layout (Inertia.js)
 *
 * [Learn more](https://inertiajs.com/pages#persistent-layouts)
 */
AddOpeningBalance.layout = (page: React.ReactNode) => (
    <MainLayout title="Add Opening Balance" children={page} />
);

export default AddOpeningBalance;
