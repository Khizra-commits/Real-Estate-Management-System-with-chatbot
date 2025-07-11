import { Link, useForm, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import SelectInput from '@/Components/Form/SelectInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import React from 'react';

interface Account {
  id: number;
  code: string;
  name: string;
  type: string;
  nature: string;
}

interface Props {
  account: Account; // Single account to edit
  banks: any[];
}

const Edit = () => {
    const { account, banks } = usePage<Props>().props; // Get the account and banks data from props

    // Initialize the form with the existing account data
    const { data, setData, errors, put, processing } = useForm({
        nature: account.nature || '',
        type: account.type || '',
        code: account.code || '',
        name: account.name || '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('accounts.update', account.id), {
            onSuccess: () => {
                // Optional: Add success handling logic
            },
        });
    };

    return (
        <div>
            <div>
                <h1 className="mb-6 text-xl font-bold">
                    <Link
                        href={route('accounts')}
                        className="text-[#00648E] hover:text-[#0076A8]"
                    >
                        Accounts
                    </Link>
                    <span className="font-medium text-indigo-600"> /</span> Edit
                </h1>
            </div>
            <div className="max-w-5xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
                <form onSubmit={submit}>
                    <div className="grid gap-6 p-6 lg:grid-cols-3">
                        <div className="col-span-3">
                            <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Account Information</h2>
                        </div>

                        <FieldGroup label="Account Nature" name="nature">
                            <SelectInput
                                name="nature"
                                value={data.nature}
                                onChange={(e) => setData('nature', e.target.value)}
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
                            />
                        </FieldGroup>

                        {/* Dropdown for Account Type */}
                        <FieldGroup label="Type" name="type">
                            <SelectInput
                                name="type"
                                value={data.type}
                                onChange={(e) => setData('type', e.target.value)}
                                options={[
                                    { value: '', label: 'Select Type' },
                                    { value: 'general', label: 'General' },
                                    { value: 'cash', label: 'Cash' },
                                    { value: 'bank', label: 'Bank' },
                                ]}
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

                        <FieldGroup label="Code" name="code">
                            <TextInput
                                name="code"
                                value={data.code}
                                disabled
                                className="bg-gray-100 text-gray-700"
                            />
                        </FieldGroup>

                        <FieldGroup label="Name" name="name">
                            <TextInput
                                name="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                            />
                        </FieldGroup>
                    </div>

                    <div className="flex items-center justify-end px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <LoadingButton
                            loading={processing}
                            type="submit"
                            className="btn-indigo"
                        >
                            Update Account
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
Edit.layout = (page: React.ReactNode) => (
    <MainLayout title="Edit" children={page} />
);

export default Edit;
