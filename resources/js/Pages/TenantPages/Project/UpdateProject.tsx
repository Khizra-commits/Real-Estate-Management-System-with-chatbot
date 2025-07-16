import MainLayout from '@/Layouts/TenantLayout';
import {Link, useForm, usePage } from '@inertiajs/react';
import React from 'react';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';

interface Project {
  id: number;
  name: string;
}

interface Props {
  project: Project;
  [key: string]: any; // ✅ Fix here
}

const UpdateProject = () => {
  const { project } = usePage<Props>().props;

  const {
    data,
    setData,
    put,
    processing,
    errors,
    recentlySuccessful,
  } = useForm({
    name: project.name,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    put(route('update.project', project.id), {
      onSuccess: () => {
        console.log('Project updated successfully!');
      },
      onError: (errors) => {
        console.error('Error updating project:', errors);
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
          <span className="font-medium text-[#0082BE]"> /</span> Edit
        </h1>
      </div>
      <div className="w-full max-w-2xl p-8 bg-white rounded-lg shadow-lg">
        {recentlySuccessful && (
          <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
            Project updated successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Project Name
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
            {processing ? 'Updating...' : 'Update Project'}
          </button>
        </form>
      </div>
    </div>
  );
};

UpdateProject.layout = (page: React.ReactNode) => (
  <MainLayout title="Edit Project">{page}</MainLayout>
);

export default UpdateProject;
