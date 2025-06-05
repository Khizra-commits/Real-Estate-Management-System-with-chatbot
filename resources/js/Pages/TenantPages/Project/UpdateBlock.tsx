import MainLayout from '@/Layouts/TenantLayout';
import { useForm, usePage } from '@inertiajs/react';
import type { PageProps } from '@inertiajs/inertia';
import React from 'react';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';

interface Project {
  id: number;
  name: string;
}

interface Block {
  id: number;
  name: string;
  project_id: number;
}

interface Props extends PageProps {
  block: Block;
  projects: Project[];
}

const UpdateBlock = () => {
  const { block, projects } = usePage<Props>().props;

  const {
    data,
    setData,
    put,
    processing,
    errors,
    recentlySuccessful,
  } = useForm({
    name: block.name,
    project_id: block.project_id,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    put(route('update.block', block.id), {
      onSuccess: () => {
        console.log('Block updated successfully!');
      },
      onError: (errors) => {
        console.error('Error updating block:', errors);
      },
    });
  };

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Update Block</h1>
      <LinkButton href={route('block.list')} className="mb-4">
        View All Blocks
      </LinkButton>

      <div className="w-full max-w-2xl p-8 bg-white rounded-lg shadow-lg">
        {recentlySuccessful && (
          <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
            Block updated successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Block Name
            </label>
            <input
              type="text"
              id="name"
              value={data.name}
              onChange={(e) => setData('name', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
            />
            {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
          </div>

          <div className="mb-6">
            <label htmlFor="project_id" className="block text-sm font-medium text-gray-700">
              Project
            </label>
            <select
              id="project_id"
              value={data.project_id}
              onChange={(e) => setData('project_id', Number(e.target.value))}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
            >
              <option value="">Select a project</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
            {errors.project_id && <p className="text-sm text-red-500">{errors.project_id}</p>}
          </div>

          <button
            type="submit"
            disabled={processing}
            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            {processing ? 'Updating...' : 'Update Block'}
          </button>
        </form>
      </div>
    </div>
  );
};

UpdateBlock.layout = (page: React.ReactNode) => (
  <MainLayout title="Edit Block">{page}</MainLayout>
);

export default UpdateBlock;
