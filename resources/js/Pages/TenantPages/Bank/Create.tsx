import { Link, useForm, usePage, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import SelectInput from '@/Components/Form/SelectInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import React, { useState, useEffect } from 'react';


interface Props {
  banks: any;
}

const Create = () => {
    const page = usePage<Props>();

    const { data, setData, errors, post, processing, reset } = useForm({
        title: '',
        account_no: '',
        branch_code: '',
        swift_code: '',
        bank_name: '',
        location: '',
    });

    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      post(route('banks.store'), {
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
                        Banks
                    </Link>
                    <span className="font-medium text-indigo-600"> /</span> Create
                </h1>
            </div>

            <div className="max-w-5xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
                <form onSubmit={submit}>
                    <div className="grid gap-6 p-6 lg:grid-cols-3">

                      <div className="col-span-3">
                          <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Add Bank</h2>
                      </div>

                        <FieldGroup label="Title *" name="title">
                          <TextInput
                            name="title"
                            required
                            value={data.title} // Bind the value to the useForm data
                            onChange={(e) => setData('title', e.target.value)} // Update code
                          />
                        </FieldGroup>

                        <FieldGroup label="Account No *" name="account_no">
                          <TextInput
                            name="account_no"
                            required
                            value={data.account_no} // Bind the value to the useForm data
                            onChange={(e) => setData('account_no', e.target.value)} // Update code
                          />
                        </FieldGroup>
                        <FieldGroup label="Branch Code *" name="branch_code">
                          <TextInput
                            name="branch_code"
                            required
                            value={data.branch_code} // Bind the value to the useForm data
                            onChange={(e) => setData('branch_code', e.target.value)} // Update nature
                          />
                        </FieldGroup>
                        <FieldGroup label="Swift Code" name="swift_code">
                          <TextInput
                            name="swift_code"
                            value={data.swift_code} // Bind the value to the useForm data
                            onChange={(e) => setData('swift_code', e.target.value)} // Update type
                          />
                        </FieldGroup>

                        <FieldGroup label="Bank Name *" name="bank_name">
                          <TextInput
                            name="bank_name"
                            required
                            value={data.bank_name} // Bind the value to the useForm data
                            onChange={(e) => setData('bank_name', e.target.value)} // Update name
                          />
                        </FieldGroup>

                        <FieldGroup label="Location *" name="location">
                          <TextInput
                            name="location"
                            required
                            value={data.location} // Bind the value to the useForm data
                            onChange={(e) => setData('location', e.target.value)} // Update location
                          />
                        </FieldGroup>

                    </div>

                    <div className="flex items-center justify-end px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <LoadingButton
                            loading={processing}
                            type="submit"
                            className="btn-indigo"
                        >
                            Create Bank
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
