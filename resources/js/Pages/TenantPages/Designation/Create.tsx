import { Link, useForm, usePage, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import SelectInput from '@/Components/Form/SelectInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import React, { useState, useEffect } from 'react';

interface Designation {
  title: string;
  id: number;
}

interface Props {
  designations: Designation[];
}

const Create = () => {
    const {designations=[]} = usePage<Props>().props;

    const { data, setData, errors, post, processing, reset } = useForm({
        title: '',
    });

    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      post(route('designations.store'), {
        onSuccess: () => reset(),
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
                    <span className="font-medium text-indigo-600"> /</span> Create
                </h1>
            </div>
            <div className="max-w-5xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
                <form onSubmit={submit}>
                    <div className="grid gap-6 p-6 lg:grid-cols-3">
                        <FieldGroup label="Title *" name="title">
                          <TextInput
                            name="title"
                            required
                            value={data.title} // Bind the value to the useForm data
                            onChange={(e) => setData('title', e.target.value)} // Update name
                          />
                        </FieldGroup>

                    </div>

                    <div className="flex items-center justify-end px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <LoadingButton
                            loading={processing}
                            type="submit"
                            className="btn-indigo"
                        >
                            Create Designation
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
    <MainLayout title="Create designation" children={page} />
);

export default Create;
