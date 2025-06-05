import MainLayout from '@/Layouts/TenantLayout';
import { useForm } from '@inertiajs/react';
import React from 'react';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';
import LoadingButton from '@/Components/Button/LoadingButton';

interface Module {
  id: number;
  name: string;
}
interface CreateProps {
  projects: Module[]; 
}

interface CreateComponent extends React.FC<CreateProps> {
  layout: (page: React.ReactNode) => React.ReactNode;
}

const Create: CreateComponent  = ({ projects }) => {
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    project_id: '',
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    post(route('store.block'), {
      onSuccess: () => {
        // alert('Tenant created successfully!');
        // window.location.reload();
      },
      onError: (errors) => {
        console.error('Error creating tenant:', errors);
      },
    });
  };

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Create Block / Sector</h1>
      <LinkButton href={route('block.list')} className='mb-4'>
          View All Blocks
      </LinkButton>
      <div className="flex justify-left items-center">
        <div className="w-full max-w-2xl p-8 bg-white rounded-lg shadow-lg">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Block Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={data.name}
                  onChange={(e) => setData('name', e.target.value)}
                  placeholder="Enter Name"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                />
                {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="type" className="block text-sm font-medium text-gray-700">
                  Select Project
                </label>
                <select
                  id="type"
                  value={data.project_id}
                  onChange={(e) => setData('project_id', e.target.value)} 
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                >
                  <option value="" disabled>Select Project</option>
                  {projects.map((project: Module) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
                {errors.project_id && <p className="text-sm text-red-500">{errors.project_id}</p>}
              </div>
            </div>
            <div className="flex justify-start mt-6">
              <LoadingButton
                  loading={processing}
                  type="submit"
              >
                  Create Block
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