import MainLayout from '@/Layouts/TenantLayout';
import { Link, useForm } from '@inertiajs/react';
import React from 'react';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';
import LoadingButton from '@/Components/Button/LoadingButton';

interface Module {
  id: number;
  name: string;
}

interface BlockType {
  id: number;
  name: string;
}

interface CreateProps {
  projects: Module[];
  block_types: BlockType[];
}

const Create: React.FC<CreateProps> & { layout: (page: React.ReactNode) => React.ReactNode } = ({
  projects,
  block_types,
}) => {
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    project_id: '',
    block_type_id: '',
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    post(route('store.block'), {
      onSuccess: () => {
        // alert('Block created successfully!');
        // window.location.reload();
      },
      onError: (errors) => {
        console.error('Error creating block:', errors);
      },
    });
  };

  return (
    <div>
      <div>
        <h1 className="mb-6 text-xl font-bold">
          <Link
            href={route('block.list')}
            className="text-[#0082BE] hover:text-[#0076A8]"
          >
            Blocks
          </Link>
          <span className="font-medium text-[#0082BE]"> /</span> Create
        </h1>
      </div>

      <div className="flex justify-left items-center">
        <div className="w-full max-w-2xl p-8 bg-white rounded-lg shadow-lg">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">

              <div>
                <label htmlFor="project_id" className="block text-sm font-medium text-gray-700">
                  Select Project
                </label>
                <select
                  id="project_id"
                  value={data.project_id}
                  onChange={(e) => setData('project_id', e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                >
                  <option value="" disabled>
                    Select Project
                  </option>
                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
                {errors.project_id && <p className="text-sm text-red-500">{errors.project_id}</p>}
              </div>

              <div>
                <label htmlFor="block_type_id" className="block text-sm font-medium text-gray-700">
                  Select Block Type
                </label>
                <select
                  id="block_type_id"
                  value={data.block_type_id}
                  onChange={(e) => setData('block_type_id', e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                >
                  <option value="" disabled>
                    Select Block Type
                  </option>
                  {block_types.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.name}
                    </option>
                  ))}
                </select>
                {errors.block_type_id && (
                  <p className="text-sm text-red-500">{errors.block_type_id}</p>
                )}
              </div>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Name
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
            </div>

            <div className="flex justify-start mt-6">
              <LoadingButton loading={processing} type="submit">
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
