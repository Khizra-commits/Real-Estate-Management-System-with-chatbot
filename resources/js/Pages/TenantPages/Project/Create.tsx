import MainLayout from '@/Layouts/TenantLayout';
import { Link, useForm } from '@inertiajs/react';
import React from 'react';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';
import LoadingButton from '@/Components/Button/LoadingButton';

interface Module {
  id: number;
  name: string;
}

const Create = () => {
  const { data, setData, post, processing, errors, recentlySuccessful  } = useForm({
    name: '',
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    post(route('store.project'), {
      onSuccess: () => {
        setData('name', '');
      },
      onError: (errors) => {
        console.error('Error creating tenant:', errors);
      },
    });
  };

  return (
    <div>
      <div>
        <h1 className="mb-6 text-xl font-bold">
          <Link
            href={route('project.list')}
            className="text-[#0082BE] hover:text-[#0076A8]"
          >
            Projects
          </Link>
          <span className="font-medium text-[#0082BE]"> /</span> Create
        </h1>
      </div>
    <div className="flex justify-left items-center">
    <div className="w-full max-w-2xl p-8 bg-white rounded-lg shadow-lg">
    {recentlySuccessful && (
            <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
              Project created successfully!
            </div>
          )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Project Name
              </label>
              <input
                type="text"
                id="name"
                value={data.name}
                onChange={(e) => setData('name', e.target.value)}
                placeholder="Enter Name"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-indigo-500 sm:text-sm"
                required
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
            </div>
          </div>
          <div className="flex justify-start mt-6">
              <LoadingButton
                  loading={processing}
                  type="submit"
              >
                  Create Project
              </LoadingButton>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
};

Create.layout = (page: React.ReactNode) => <MainLayout title="Create Tenant">{page}</MainLayout>;

export default Create;
