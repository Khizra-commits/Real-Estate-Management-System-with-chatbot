import { Link, useForm, usePage, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import SelectInput from '@/Components/Form/SelectInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import React, { useState, useEffect } from 'react';

interface Account {
  id: number;
  code: number;
  name: string;
  type: string;
}

interface Props {
  accounts: Account[];
  banks: any[];
}

const Create = () => {
    const {banks=[]} = usePage<Props>().props;

    const { data, setData, errors, post, processing, reset } = useForm({
        nature: '',
        type: '',
        code: '',
        name: '',
        bank_id: '',

    });

    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      post(route('accounts.store'), {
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
                    <span className="font-medium text-indigo-600"> /</span> Create
                </h1>
            </div>
            <div className="max-w-5xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
                <form onSubmit={submit}>
                    <div className="grid gap-6 p-6 lg:grid-cols-3">
                        <div className="col-span-3">
                            <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Add Ledger Account</h2>
                        </div>

                        <FieldGroup label="Account Nature *" name="nature">
                          <SelectInput
                            name="nature"
                            required
                            options={[
                              { value: '', label: 'Select Nature' },
                              { value: '001 - Fixed Asset', label: '001 - Fixed Asset' },
                              { value: '002 - Current Asset', label: '002 - Current Asset' },
                              { value: '003 - Capital', label: '003 - Capital' },
                              { value: '004 - Long-Term Liability', label: '004 - Long-Term Liability' },
                              { value: '005 - Short-Term Liability', label: '005 - Short-Term Liability' },
                              { value: '006 - Revenue', label: '006 - Revenue' },
                              { value: '007 - Expense', label: '007 - Expense' },
                              { value: '008 - Cost of Sales', label: '008 - Cost of Sales' }
                            ]}
                            onChange={(e) => setData('nature', e.target.value)}
                          />
                        </FieldGroup>

                        <FieldGroup label="Type *" name="type">
                          <SelectInput
                            required
                            options={[
                              { value: '', label: 'Select Type' },
                              { value: 'general', label: 'General' },
                              { value: 'cash', label: 'Cash' },
                              { value: 'bank', label: 'Bank' },
                            ]}
                            onChange={(e) => setData('type', e.target.value)} // Update type
                          />
                        </FieldGroup>

                        {data.type === 'bank' && (
                          <FieldGroup label="Bank Name *" name="bank_id">
                            <SelectInput
                              name="bank_id"
                              // required
                              options={[
                                { value: '', label: 'Select Bank' },
                                ...banks.map(bank => ({
                                  value: bank.id.toString(),
                                  label: bank.bank_name || bank.title,
                                }))
                              ]}
                              onChange={(e) => setData('bank_id', e.target.value)}
                            />
                          </FieldGroup>
                        )}

                        {/* <FieldGroup label="Code *" name="code">
                          <TextInput
                            name="code"
                            // disabled
                            // className="bg-gray-100 text-gray-700"
                            value={data.code} // Bind the value to the useForm data
                            onChange={(e) => setData('code', e.target.value)} // Update code
                          />
                        </FieldGroup> */}

                        <FieldGroup label="Name *" name="name">
                          <TextInput
                            name="name"
                            required
                            value={data.name} // Bind the value to the useForm data
                            onChange={(e) => setData('name', e.target.value)} // Update name
                          />
                        </FieldGroup>

                    </div>

                    <div className="flex items-center justify-end px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <LoadingButton
                            loading={processing}
                            type="submit"
                            className="btn-indigo"
                        >
                            Create Account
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
Create.layout = (page: React.ReactNode) => (
    <MainLayout title="Create Account" children={page} />
);

export default Create;
