import MainLayout from '@/Layouts/TenantLayout';
import { Link, useForm, usePage } from '@inertiajs/react';
import type { PageProps } from '@inertiajs/inertia';
import React from 'react';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';

interface Project {
  id: number;
  name: string;
}
interface BlockType {
  id: number;
  name: string;
}

interface Block {
  id: number;
  name: string;
  project_id: number;
  block_type_id: number;
  block_type?: BlockType;
}

interface Props extends PageProps {
  block: Block;
  projects: Project[];
  block_types: BlockType[];
}
const UpdateBlock = () => {
  const { block, projects, block_types } = usePage<Props>().props;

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
    block_type_id: block.block_type_id,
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
      <div>
        <h1 className="mb-6 text-xl font-bold">
          <Link
            href={route('block.list')}
            className="text-[#0082BE] hover:text-[#0076A8]"
          >
            Blocks
          </Link>
          <span className="font-medium text-[#0082BE]"> /</span> Edit
        </h1>
      </div>

      <div className="w-full max-w-2xl p-8 bg-white rounded-lg shadow-lg">
        {recentlySuccessful && (
          <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
            Block updated successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          <div className="mb-6">
            <label htmlFor="project_id" className="block text-sm font-medium text-gray-700">
              Project
            </label>
            <select
              id="project_id"
              value={data.project_id}
              onChange={(e) => setData('project_id', Number(e.target.value))}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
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
          <div className="mb-6">
            <label htmlFor="block_type_id" className="block text-sm font-medium text-gray-700">
              Block Type
            </label>
            <select
              id="block_type_id"
              value={data.block_type_id}
              onChange={(e) => setData('block_type_id', Number(e.target.value))}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
              required
            >
              <option value="">Select a block type</option>
              {block_types.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
            {errors.block_type_id && <p className="text-sm text-red-500">{errors.block_type_id}</p>}
          </div>
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Block Name
            </label>
            <input
              type="text"
              id="name"
              value={data.name}
              onChange={(e) => setData('name', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
              required
            />
            {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
          </div>

          <button
            type="submit"
            disabled={processing}
            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-[#0082BE] hover:bg-[#0076A8]"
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
