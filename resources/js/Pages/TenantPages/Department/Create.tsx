import { Link, useForm, usePage, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import SelectInput from '@/Components/Form/SelectInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import React, { useState, useEffect } from 'react';

interface Department {
    id: number;
    code: string;
    name: string;
    status: string;
}

interface Props {
  departments: Department[];
}

const Create = () => {
    const {departments=[]} = usePage<Props>().props;

    const { data, setData, errors, post, processing, reset } = useForm({
        code: '',
        name: '',
        description: '',
        status: '',
    });

    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      post(route('departments.store'), {
        onSuccess: () => reset(),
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
                        Departments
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
                        <FieldGroup label="Code *" name="code">
                          <TextInput
                            name="code"
                            // disabled
                            // className="bg-gray-100 text-gray-700"
                            value={data.code} // Bind the value to the useForm data
                            onChange={(e) => setData('code', e.target.value)} // Update code
                          />
                        </FieldGroup>

                        <FieldGroup label="Name *" name="name">
                          <TextInput
                            name="name"
                            required
                            value={data.name} // Bind the value to the useForm data
                            onChange={(e) => setData('name', e.target.value)} // Update name
                          />
                        </FieldGroup>

                        <FieldGroup label="Description" name="description">
                          <TextInput
                            name="description"
                            value={data.description} // Bind the value to the useForm data
                            onChange={(e) => setData('description', e.target.value)} // Update description
                          />
                        </FieldGroup>

                        <FieldGroup label="Status" name="status">
                          <SelectInput
                            name="status"
                            value={data.status} // Bind the value to the useForm data
                            onChange={(e) => setData('status', e.target.value)} // Update status
                            options={[
                              {value: '', label: 'Select Status'},
                              { value: 'active', label: 'Active' },
                              { value: 'inactive', label: 'Inactive' },
                            ]}
                          />
                        </FieldGroup>

                    </div>

                    <div className="flex items-center justify-end px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <LoadingButton
                            loading={processing}
                            type="submit"
                            className="btn-indigo"
                        >
                            Create Department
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
    <MainLayout title="Create Department" children={page} />
);

export default Create;
