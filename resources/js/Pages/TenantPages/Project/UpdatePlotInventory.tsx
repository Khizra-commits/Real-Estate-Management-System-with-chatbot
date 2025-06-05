import MainLayout from '@/Layouts/TenantLayout';
import { useForm } from '@inertiajs/react';
import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';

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

interface PlotInventory {
  id: number;
  project?: Project;
  block?: Block;
  plot_category?: PlotCategory;
  size?: { value: string; unit: string }[];
  dimension?: { value: string; unit: string }[];
  price?: { price: string; unit: string }[];
  street_number?: string;
  plot_number?: string;
  reg_number?: string;
}

const UpdatePlotInventory = ({
  single_plot_inventory = {} as PlotInventory,
  projects = [],
  blocks = [],
  plot_categories = [],
}: {
  single_plot_inventory?: PlotInventory;
  projects?: Project[];
  blocks?: Block[];
  plot_categories?: PlotCategory[];
}) => {
  // Default values for all properties
  const defaultPlotInventory = {
    project: { id: '', name: '' },
    block: { id: '', name: '', project_id: '' },
    plot_category: { id: '', name: '' },
    size: [],
    dimension: [],
    price: [],
    street_number: '',
    plot_number: '',
    reg_number: '',
  };

  const mergedPlotInventory = { ...defaultPlotInventory, ...single_plot_inventory };

  const { data, setData, put, processing, errors } = useForm({
    project: mergedPlotInventory.project?.id?.toString() || '',
    block: mergedPlotInventory.block?.id?.toString() || '',
    category: mergedPlotInventory.plot_category?.id?.toString() || '',
    sizes: Array.isArray(mergedPlotInventory.size) ? mergedPlotInventory.size : [], // Ensure sizes is an array
    dimensions: Array.isArray(mergedPlotInventory.dimension) ? mergedPlotInventory.dimension : [], // Ensure dimensions is an array
    streetNo: mergedPlotInventory.street_number || '',
    plotNo: mergedPlotInventory.plot_number || '',
    regNo: mergedPlotInventory.reg_number || '',
    selectedPrices: Array.isArray(mergedPlotInventory.price) ? mergedPlotInventory.price : [], // Ensure selectedPrices is an array
  });

  const [sizeInput, setSizeInput] = useState('');
  const [sizeUnit, setSizeUnit] = useState('sq ft');
  const [dimensionInput, setDimensionInput] = useState('');
  const [dimensionUnit, setDimensionUnit] = useState('sq ft');
  const [priceInput, setPriceInput] = useState('');
  const [priceUnit, setPriceUnit] = useState('sq ft');
  const [filteredBlocks, setFilteredBlocks] = useState<Block[]>([]);

  // Filter blocks based on selected project
  useEffect(() => {
    if (data.project) {
      const filtered = blocks.filter(block =>
        block?.project_id?.toString() === data.project.toString()
      );
      setFilteredBlocks(filtered);
    } else {
      setFilteredBlocks(blocks);
    }
  }, [data.project, blocks]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    put(route('plot_inventory_update.store', { id: mergedPlotInventory.id }), {
      onSuccess: () => {
        // Handle successful update
      },
      onError: (errors) => {
        console.error('Error updating plot:', errors);
      },
      preserveScroll: true,
    });
  };

  const handleAddSize = () => {
    if (!sizeInput) {
      alert('Size value is required.');
      return;
    }
    const newSize = { value: sizeInput, unit: sizeUnit };
    setData('sizes', [...data.sizes, newSize]);
    setSizeInput('');
    setSizeUnit('sq ft');
  };

  const handleRemoveSize = (index: number) => {
    const newSizes = data.sizes.filter((_, i) => i !== index);
    setData('sizes', newSizes);
  };

  const handleAddDimension = () => {
    if (!dimensionInput) {
      alert('Dimension value is required.');
      return;
    }
    const newDimension = { value: dimensionInput, unit: dimensionUnit };
    setData('dimensions', [...data.dimensions, newDimension]);
    setDimensionInput('');
    setDimensionUnit('sq ft');
  };

  const handleRemoveDimension = (index: number) => {
    const newDimensions = data.dimensions.filter((_, i) => i !== index);
    setData('dimensions', newDimensions);
  };

  const handleAddPrice = () => {
    if (!priceInput) {
      alert('Price value is required.');
      return;
    }
    const newPrice = { price: priceInput, unit: priceUnit };
    setData('selectedPrices', [...data.selectedPrices, newPrice]);
    setPriceInput('');
    setPriceUnit('sq ft');
  };

  const handleRemovePrice = (index: number) => {
    const newPrices = data.selectedPrices.filter((_, i) => i !== index);
    setData('selectedPrices', newPrices);
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData('category', e.target.value);
  };

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Update Plot Inventory</h1>
      <div className="flex justify-left items-center">
        <div className="w-full p-8 bg-white rounded-lg shadow-lg">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label htmlFor="project" className="block text-sm font-medium text-gray-700">
                  Select Project
                </label>
                <select
                  id="project"
                  value={data.project}
                  onChange={(e) => setData('project', e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                >
                  <option value="">Select Project</option>
                  {(projects || []).map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
                {errors.project && <p className="text-sm text-red-500">{errors.project}</p>}
              </div>

              <div>
                <label htmlFor="block" className="block text-sm font-medium text-gray-700">
                  Select Block
                </label>
                <select
                  id="block"
                  value={data.block}
                  onChange={(e) => setData('block', e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                >
                  <option value="">Select Block</option>
                  {(filteredBlocks || []).map((block) => (
                    <option key={block.id} value={block.id}>
                      {block.name}
                    </option>
                  ))}
                </select>
                {errors.block && <p className="text-sm text-red-500">{errors.block}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Category</label>
                <div className="flex items-center space-x-4 mt-3">
                  {(plot_categories || []).map((category) => (
                    <div key={category.id}>
                      <input
                        type="radio"
                        id={`category-${category.id}`}
                        name="category"
                        value={category.id}
                        checked={data.category === category.id.toString()}
                        onChange={handleRadioChange}
                        className="h-4 w-4"
                      />
                      <label htmlFor={`category-${category.id}`} className="ml-2 text-sm text-gray-700">
                        {category.name}
                      </label>
                    </div>
                  ))}
                </div>
                {errors.category && <p className="text-sm text-red-500">{errors.category}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Size (e.g 272 sq ft / sq yrd)</label>
                <div className="flex items-center space-x-4 mb-2">
                  <input
                    type="number"
                    value={sizeInput}
                    onChange={(e) => setSizeInput(e.target.value)}
                    placeholder="Enter size"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                  <select
                    value={sizeUnit}
                    onChange={(e) => setSizeUnit(e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  >
                    <option value="sq ft">sq ft</option>
                    <option value="sq yrd">sq yrd</option>
                  </select>
                  <button
                    type="button"
                    onClick={handleAddSize}
                    className="ml-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.sizes.map((size, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded-md"
                    >
                      <span>{size.value} {size.unit}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSize(index)}
                        className="text-red-500 ml-2 hover:text-red-700"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
                {errors.sizes && <p className="text-sm text-red-500">{errors.sizes}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Dimension (e.g 20*20 sq ft / sq yrd)</label>
                <div className="flex items-center space-x-4 mb-2">
                  <input
                    type="text"
                    value={dimensionInput}
                    onChange={(e) => setDimensionInput(e.target.value)}
                    placeholder="Enter dimension"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                  <select
                    value={dimensionUnit}
                    onChange={(e) => setDimensionUnit(e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  >
                    <option value="sq ft">sq ft</option>
                    <option value="sq yrd">sq yrd</option>
                  </select>
                  <button
                    type="button"
                    onClick={handleAddDimension}
                    className="ml-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.dimensions.map((dimension, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded-md"
                    >
                      <span>{dimension.value} {dimension.unit}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveDimension(index)}
                        className="text-red-500 ml-2 hover:text-red-700"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
                {errors.dimensions && <p className="text-sm text-red-500">{errors.dimensions}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="streetNo" className="block text-sm font-medium text-gray-700">
                  Street Number
                </label>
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
                <label htmlFor="plotNo" className="block text-sm font-medium text-gray-700">
                  Plot Number
                </label>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="regNo" className="block text-sm font-medium text-gray-700">
                  Registration Number
                </label>
                <input
                  type="text"
                  id="regNo"
                  value={data.regNo}
                  onChange={(e) => setData('regNo', e.target.value)}
                  placeholder="Enter Registration Number"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                />
                {errors.regNo && <p className="text-sm text-red-500">{errors.regNo}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Price Per (sq ft / sq yrd)</label>
                <div className="flex items-center space-x-4 mb-2">
                  <input
                    type="number"
                    value={priceInput}
                    onChange={(e) => setPriceInput(e.target.value)}
                    placeholder="Enter price"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                  <select
                    value={priceUnit}
                    onChange={(e) => setPriceUnit(e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  >
                    <option value="sq ft">sq ft</option>
                    <option value="sq yrd">sq yrd</option>
                  </select>
                  <button
                    type="button"
                    onClick={handleAddPrice}
                    className="ml-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.selectedPrices.map((price, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded-md"
                    >
                      <span>{price.price} {price.unit}</span>
                      <button
                        type="button"
                        onClick={() => handleRemovePrice(index)}
                        className="text-red-500 ml-2 hover:text-red-700"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
                {errors.selectedPrices && <p className="text-sm text-red-500">{errors.selectedPrices}</p>}
              </div>
            </div>

            <div className="flex justify-start mt-6">
              <button
                type="submit"
                disabled={processing}
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                {processing ? 'Updating...' : 'Update Plot'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

UpdatePlotInventory.layout = (page: React.ReactNode) => (
  <MainLayout title="Update Plot">{page}</MainLayout>
);

export default UpdatePlotInventory;
