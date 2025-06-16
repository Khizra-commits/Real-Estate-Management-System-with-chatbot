import { Link, useForm, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import SelectInput from '@/Components/Form/SelectInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import React from 'react';

interface Designation {
  title: string
}

interface Props {
  designation: Designation;
}

const Edit = () => {
    const { designation } = usePage<Props>().props; // Get the designation data from props

    // Initialize the form with the existing designation data
    const { data, setData, errors, put, processing } = useForm({
        title: designation.title || '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('designations.update', designation.id), {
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
                        href={route('designations')}
                        className="text-[#00648E] hover:text-[#0076A8]"
                    >
                        Designations
                    </Link>
                    <span className="font-medium text-indigo-600"> /</span> Edit
                </h1>
            </div>
            <div className="max-w-5xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
                <form onSubmit={submit}>
                    <div className="grid gap-6 p-6 lg:grid-cols-3">
                        <FieldGroup label="Title *" name="title">
                           <TextInput
                               name="title"
                               value={data.title}
                               onChange={(e) => setData('title', e.target.value)}
                           />
                       </FieldGroup>
                    </div>

                    <div className="flex items-center justify-end px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <LoadingButton
                            loading={processing}
                            type="submit"
                            className="btn-indigo"
                        >
                            Update Designation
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
