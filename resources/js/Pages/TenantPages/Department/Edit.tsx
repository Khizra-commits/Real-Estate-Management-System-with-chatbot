import { Link, useForm, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import SelectInput from '@/Components/Form/SelectInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import React from 'react';

interface Department {
  id: number;
  code: string;
  name: string;
  status: string;
  description?: string;
}

interface Props {
  department: Department;
}

const Edit = () => {
    const { department } = usePage<Props>().props; // Get the department data from props

    // Initialize the form with the existing department data
    const { data, setData, errors, put, processing } = useForm({
        status: department.status || '',
        code: department.code || '',
        name: department.name || '',
        description: department.description || '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('departments.update', department.id), {
            onSuccess: () => {
                // Optional: Add success handling logic
            },
        });
    };

    return (
        <div>
            <div>
                <h1 className="mb-6 text-2xl font-bold">
                    <Link
                        href={route('departments')}
                        className="text-[#00648E] hover:text-[#0076A8]"
                    >
                        Departments
                    </Link>
                    <span className="font-medium text-indigo-600"> /</span> Edit
                </h1>
            </div>
            <div className="max-w-5xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
                <form onSubmit={submit}>
                    <div className="grid gap-6 p-6 lg:grid-cols-3">
                        <div className="col-span-3">
                            <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">department Information</h2>
                        </div>

                        <FieldGroup label="Code *" name="code">
                            <TextInput
                                name="code"
                                value={data.code}
                                onChange={(e) => setData('code', e.target.value)}
                                disabled
                                className="bg-gray-100 text-gray-700"
                            />
                        </FieldGroup>
                        <FieldGroup label="Name *" name="name">
                            <TextInput
                                name="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                            />
                        </FieldGroup>
                        <FieldGroup label="Status *" name="status">
                            <SelectInput
                                name="status"
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value)}
                                options={[
                                    { value: 'active', label: 'Active' },
                                    { value: 'inactive', label: 'Inactive' },
                                ]}
                            />
                        </FieldGroup>
                        <FieldGroup label="Description" name="description">
                            <TextInput
                                name="description"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                            />
                        </FieldGroup>

                    </div>

                    <div className="flex items-center justify-end px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <LoadingButton
                            loading={processing}
                            type="submit"
                            className="btn-indigo"
                        >
                            Update department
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
