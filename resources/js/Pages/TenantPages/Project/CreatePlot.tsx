import MainLayout from '@/Layouts/TenantLayout';
import { useForm } from '@inertiajs/react';
import React, { useState } from 'react';
import LoadingButton from '@/Components/Button/LoadingButton';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';

interface Project {
  id: string | number;
  name: string;
}

interface Block {
  id: string | number;
  name: string;
  project_id: string | number;
}

interface PlotCategory {
  id: string | number;
  name: string;
}

interface CreateProps {
  projects: Project[];
  blocks: Block[];
  plot_categories: PlotCategory[];
}

const Create = ({ projects, blocks, plot_categories }: CreateProps) => {
  const { data, setData, post, processing, errors } = useForm({
    project: '',
    type: '',
    category: '',
    size: '',
    dimension: '',
    streetNo: '',
    plotNo: '',
    RegNo: '',
    price: '',
    unit: 'sq ft',
  });

  const [filteredBlocks, setFilteredBlocks] = useState<Block[]>([]);
  const [isProjectSelected, setIsProjectSelected] = useState(false);

  const handleProjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedProjectId = e.target.value;
    setData('project', selectedProjectId);

    if (selectedProjectId) {
      const blocksForProject = blocks.filter(
        (block) => block.project_id?.toString() === selectedProjectId
      );
      setFilteredBlocks(blocksForProject);
      setIsProjectSelected(true);
    } else {
      setFilteredBlocks([]);
      setIsProjectSelected(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Trigger post request to store plot
    post(route('store.plot'), {
      onSuccess: () => {
        // Success logic (e.g., redirecting to another page or showing a success message)
      },
      onError: (errors) => {
        // Display error messages for each field
        console.error('Error creating plot:', errors);
      },
    });
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData('category', e.target.value);
  };

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Create Plot</h1>
      <LinkButton href={route('plot.list')} className='mb-4'>
      View Plots
    </LinkButton>
      <div className="flex justify-left items-center">
        <div className="w-full p-8 bg-white rounded-lg shadow-lg">
          <form onSubmit={handleSubmit} noValidate>
            {/* Project, Block, Category */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label htmlFor="project" className="block text-sm font-medium text-gray-700">Select Project</label>
                <select
                  id="project"
                  value={data.project}
                  onChange={handleProjectChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                >
                  <option value="" disabled>Select Project</option>
                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>{project.name}</option>
                  ))}
                </select>
                {errors.project && <p className="text-sm text-red-500">{errors.project}</p>}
              </div>

              <div>
                <label htmlFor="type" className="block text-sm font-medium text-gray-700">Select Block</label>
                <select
                  id="type"
                  value={data.type}
                  onChange={(e) => setData('type', e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                  disabled={!isProjectSelected}
                >
                  <option value="" disabled>Select Block</option>
                  {filteredBlocks.map((block) => (
                    <option key={block.id} value={block.id}>{block.name}</option>
                  ))}
                </select>
                {errors.type && <p className="text-sm text-red-500">{errors.type}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Category</label>
                <div className="flex items-center space-x-4 mt-3">
                  {plot_categories.map((category) => (
                    <div key={category.id}>
                      <input
                        type="radio"
                        id={category.id.toString()}
                        name="category"
                        value={category.id}
                        checked={data.category === category.id.toString()}
                        onChange={handleRadioChange}
                        className="h-4 w-4"
                        required
                      />
                      <label htmlFor={category.id.toString()} className="ml-2 text-sm text-gray-700">
                        {category.name}
                      </label>
                    </div>
                  ))}
                </div>
                {errors.category && <p className="text-sm text-red-500">{errors.category}</p>}
              </div>
            </div>

            {/* Size & Dimension */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Size</label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={data.size}
                    onChange={(e) => setData('size', e.target.value)}
                    placeholder="Enter size"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    required
                  />
                  <select
                    value={data.unit}
                    onChange={(e) => setData('unit', e.target.value)}
                    className="mt-1 block w-28 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  >
                    <option value="sq ft">sq ft</option>
                    <option value="sq yrd">sq yrd</option>
                  </select>
                </div>
                {errors.size && <p className="text-sm text-red-500">{errors.size}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Dimension</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={data.dimension}
                    onChange={(e) => setData('dimension', e.target.value)}
                    placeholder="e.g. 20x40"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    required
                  />
                  <select
                    value={data.unit}
                    onChange={(e) => setData('unit', e.target.value)}
                    className="mt-1 block w-28 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  >
                    <option value="sq ft">sq ft</option>
                    <option value="sq yrd">sq yrd</option>
                  </select>
                </div>
                {errors.dimension && <p className="text-sm text-red-500">{errors.dimension}</p>}
              </div>
            </div>

            {/* Reg No & Price */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Price</label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={data.price}
                    onChange={(e) => setData('price', e.target.value)}
                    placeholder="Enter price"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    required
                  />
                  <select
                    value={data.unit}
                    onChange={(e) => setData('unit', e.target.value)}
                    className="mt-1 block w-28 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  >
                    <option value="sq ft">sq ft</option>
                    <option value="sq yrd">sq yrd</option>
                  </select>
                </div>
                {errors.price && <p className="text-sm text-red-500">{errors.price}</p>}
              </div>
              <div>
                <label htmlFor="RegNo" className="block text-sm font-medium text-gray-700">Registration Number</label>
                <input
                  type="text"
                  id="RegNo"
                  value={data.RegNo}
                  onChange={(e) => setData('RegNo', e.target.value)}
                  placeholder="Enter Registration Number"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                />
                {errors.RegNo && <p className="text-sm text-red-500">{errors.RegNo}</p>}
              </div>
            </div>

            {/* Street & Plot No */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="streetNo" className="block text-sm font-medium text-gray-700">Street Number</label>
                <input
                  type="text"
                  id="streetNo"
                  value={data.streetNo}
                  onChange={(e) => setData('streetNo', e.target.value)}
                  placeholder="Enter Street No"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                />
                {errors.streetNo && <p className="text-sm text-red-500">{errors.streetNo}</p>}
              </div>

              <div>
                <label htmlFor="plotNo" className="block text-sm font-medium text-gray-700">Plot Number</label>
                <input
                  type="text"
                  id="plotNo"
                  value={data.plotNo}
                  onChange={(e) => setData('plotNo', e.target.value)}
                  placeholder="Enter Plot No"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                />
                {errors.plotNo && <p className="text-sm text-red-500">{errors.plotNo}</p>}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-start mt-6">
            <LoadingButton
                loading={processing}
                type="submit"
            >
                Create Plot
            </LoadingButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

Create.layout = (page: React.ReactNode) => <MainLayout title="Create Plot">{page}</MainLayout>;

export default Create;
