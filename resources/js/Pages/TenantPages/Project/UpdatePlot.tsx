import MainLayout from '@/Layouts/TenantLayout';
import { useForm, router, Link } from '@inertiajs/react';
import React, { useState, useEffect } from 'react';
import LoadingButton from '@/Components/Button/LoadingButton';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';

interface Project { id: string | number; name: string; }
interface Block { id: string | number; name: string; project_id: string | number; }
interface PlotCategory { id: string | number; name: string; }
interface Plot {
  id: number;
  street_number: string;
  plot_number: string;
  reg_number: string;
  project_id: number;
  block_id: number;
  plot_category_id: number;
  size: string;
  marla_quantity?: string;
  dimension: string;
  price: string;
  unit: string;
}

interface PlotFormData {
  project_id: string | number;
  block_id: string | number;
  plot_category_id: string | number;
  size: string;
  marla_quantity?: string;
  dimension: string;
  street_number: string;
  plot_number: string;
  reg_number: string;
  price: string;
  unit: string;
}

interface UpdatePlotProps {
  singlePlot: Plot | null;
  projects: Project[];
  blocks: Block[];
  plot_categories: PlotCategory[];
}

const UpdatePlot = ({ singlePlot = null, projects = [], blocks = [], plot_categories = [] }: UpdatePlotProps) => {
  const { data, setData, patch, processing, errors } = useForm<PlotFormData>({
    project_id: singlePlot?.project_id || '',
    block_id: singlePlot?.block_id || '',
    plot_category_id: singlePlot?.plot_category_id || '',
    size: singlePlot?.size || '',
    marla_quantity: singlePlot?.marla_quantity || '',
    dimension: singlePlot?.dimension || '',
    street_number: singlePlot?.street_number || '',
    plot_number: singlePlot?.plot_number || '',
    reg_number: singlePlot?.reg_number || '',
    price: singlePlot?.price || '',
    unit: singlePlot?.unit || 'sq ft',
  });

  const [filteredBlocks, setFilteredBlocks] = useState<Block[]>([]);
  const [isProjectSelected, setIsProjectSelected] = useState<boolean>(!!singlePlot?.project_id);

  useEffect(() => {
    if (singlePlot?.project_id) {
      const blocksForProject = blocks.filter(block => block.project_id.toString() === singlePlot.project_id.toString());
      setFilteredBlocks(blocksForProject);
    }
  }, [singlePlot, blocks]);

  const handleProjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedProjectId = e.target.value;
    setData('project_id', selectedProjectId);
    if (selectedProjectId) {
      const blocksForProject = blocks.filter(block => block.project_id.toString() === selectedProjectId);
      setFilteredBlocks(blocksForProject);
      setIsProjectSelected(true);
    } else {
      setFilteredBlocks([]);
      setIsProjectSelected(false);
    }
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData('plot_category_id', e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = {
      ...data,
      size: data.unit === 'marla' ? '' : data.size,
      marla_quantity: data.unit === 'marla' ? data.marla_quantity : '',
    };
    router.patch(route('update.plot', { id: singlePlot?.id }), payload, {
      preserveScroll: true,
    });
  };

  return (
    <div>
      <div>
        <h1 className="mb-6 text-xl font-bold">
          <Link
            href={route('plot.list')}
            className="text-[#0082BE] hover:text-[#0076A8]"
          >
            Articles
          </Link>
          <span className="font-medium text-[#0082BE]"> /</span> Edit
        </h1>
      </div>

      <div className="flex justify-left items-center">
        <div className="w-full p-8 bg-white rounded-lg shadow-lg">
          <form onSubmit={handleSubmit} noValidate>

            {/* Project, Block, Category */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Select Project</label>
                <select
                  value={data.project_id.toString()}
                  onChange={handleProjectChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-[#0082BE] focus:border-[#0082BE] sm:text-sm"
                  required
                >
                  <option value="" disabled>Select Project</option>
                  {projects.map(project => (
                    <option key={project.id} value={project.id}>{project.name}</option>
                  ))}
                </select>
                {errors.project_id && <p className="text-sm text-red-500">{errors.project_id}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Select Block</label>
                <select
                  value={data.block_id.toString()}
                  onChange={(e) => setData('block_id', e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-[#0082BE] focus:border-[#0082BE] sm:text-sm"
                  required
                  disabled={!isProjectSelected}
                >
                  <option value="" disabled>Select Block</option>
                  {filteredBlocks.map(block => (
                    <option key={block.id} value={block.id}>{block.name}</option>
                  ))}
                </select>
                {errors.block_id && <p className="text-sm text-red-500">{errors.block_id}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Category</label>
                <div className="flex items-center space-x-4 mt-3">
                  {plot_categories.map(category => (
                    <div key={category.id}>
                      <input
                        type="radio"
                        id={category.id.toString()}
                        name="plot_category_id"
                        value={category.id}
                        checked={data.plot_category_id.toString() === category.id.toString()}
                        onChange={handleRadioChange}
                        className="h-4 w-4"
                        required
                      />
                      <label htmlFor={category.id.toString()} className="ml-2 text-sm text-gray-700">{category.name}</label>
                    </div>
                  ))}
                </div>
                {errors.plot_category_id && <p className="text-sm text-red-500">{errors.plot_category_id}</p>}
              </div>
            </div>

            {/* Size or Marla Quantity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {data.unit === 'marla' ? 'Marla Quantity' : 'Plot Size'}
                </label>
                <div className="flex space-x-2">
                  {data.unit === 'marla' ? (
                    <input
                      type="number"
                      value={data.marla_quantity}
                      onChange={(e) => setData('marla_quantity', e.target.value)}
                      placeholder="e.g. 5 (marla)"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
                      required
                    />
                  ) : (
                    <input
                      type="number"
                      value={data.size}
                      onChange={(e) => setData('size', e.target.value)}
                      placeholder={`Enter size in ${data.unit}`}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
                      required
                    />
                  )}
                  <select
                    value={data.unit}
                    onChange={(e) => {
                      const newUnit = e.target.value;
                      setData('unit', newUnit);
                      if (newUnit === 'marla') {
                        setData('size', '');
                      } else {
                        setData('marla_quantity', '');
                      }
                    }}
                    className="mt-1 block w-28 rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
                  >
                    <option value="sq ft">sq ft</option>
                    <option value="sq yrd">sq yrd</option>
                    <option value="marla">marla</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Plot Total Dimension</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={data.dimension}
                    onChange={(e) => setData('dimension', e.target.value)}
                    placeholder="e.g. 20x40"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
                    required
                  />
                  <select
                    value={data.unit}
                    disabled
                    className="mt-1 block w-28 rounded-md border-gray-300 shadow-sm bg-gray-100 text-gray-700 sm:text-sm"
                  >
                    <option value="sq ft">sq ft</option>
                    <option value="sq yrd">sq yrd</option>
                  </select>
                </div>
                {errors.dimension && <p className="text-sm text-red-500">{errors.dimension}</p>}
              </div>
            </div>

            {/* Price and Reg Number */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Price</label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={data.price}
                    onChange={(e) => setData('price', e.target.value)}
                    placeholder="Enter price"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
                    required
                  />
                  <select
                    value={data.unit}
                    disabled
                    className="mt-1 block w-28 rounded-md border-gray-300 shadow-sm bg-gray-100 text-gray-700 sm:text-sm"
                  >
                    <option value="sq ft">sq ft</option>
                    <option value="sq yrd">sq yrd</option>
                    <option value="marla">marla</option>
                  </select>
                </div>
                {errors.price && <p className="text-sm text-red-500">{errors.price}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Registration Number</label>
                <input
                  type="text"
                  value={data.reg_number}
                  onChange={(e) => setData('reg_number', e.target.value)}
                  placeholder="Enter Registration Number"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
                  required
                />
                {errors.reg_number && <p className="text-sm text-red-500">{errors.reg_number}</p>}
              </div>
            </div>

            {/* Street and Plot Number */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Street Number</label>
                <input
                  type="text"
                  value={data.street_number}
                  onChange={(e) => setData('street_number', e.target.value)}
                  placeholder="Enter Street No"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
                  required
                />
                {errors.street_number && <p className="text-sm text-red-500">{errors.street_number}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Plot Number</label>
                <input
                  type="text"
                  value={data.plot_number}
                  onChange={(e) => setData('plot_number', e.target.value)}
                  placeholder="Enter Plot No"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
                  required
                />
                {errors.plot_number && <p className="text-sm text-red-500">{errors.plot_number}</p>}
              </div>
            </div>

            <div className="flex justify-start mt-6">
              <LoadingButton loading={processing} type="submit">
                Update Article
              </LoadingButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

UpdatePlot.layout = (page: React.ReactNode) => <MainLayout title="Update Plot">{page}</MainLayout>;

export default UpdatePlot;
