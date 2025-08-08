import MainLayout from '@/Layouts/TenantLayout';
import { Link, useForm } from '@inertiajs/react';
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
    size: '', // Will be used for sq ft and sq yrd
    marla_quantity: '', // Will be used when unit is marla
    dimension: '',
    streetNo: '',
    plotNo: '',
    RegNo: '',
    price: '',
    unit: 'sq ft',
  });

  const [filteredBlocks, setFilteredBlocks] = useState<Block[]>([]);
  const [isProjectSelected, setIsProjectSelected] = useState(false);
  const [priceInWords, setPriceInWords] = useState('');

  const convertNumberToWords = (num: number): string => {
    if (num === 0) return 'Zero';

    const a = [
      '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
      'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen',
      'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'
    ];

    const b = [
      '', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy',
      'Eighty', 'Ninety'
    ];

    const numToWords = (n: number): string => {
      if (n < 20) return a[n];
      if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? ' ' + a[n % 10] : '');
      if (n < 1000)
        return a[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + numToWords(n % 100) : '');
      if (n < 100000)
        return numToWords(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 ? ' ' + numToWords(n % 1000) : '');
      if (n < 10000000)
        return numToWords(Math.floor(n / 100000)) + ' Lakh' + (n % 100000 ? ' ' + numToWords(n % 100000) : '');
      return numToWords(Math.floor(n / 10000000)) + ' Crore' + (n % 10000000 ? ' ' + numToWords(n % 10000000) : '');
    };

    return numToWords(num).trim();
  };

  const numberToMillions = (num: number): string => {
    return `${(num / 1000000).toFixed(2)} Million`;
  };

  const getFullPriceInWords = (num: number): string => {
    return `${convertNumberToWords(num)} (${numberToMillions(num)})`;
  };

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

    // Prepare the data to be sent based on the unit
    const formData = {
      project: data.project,
      type: data.type,
      category: data.category,
      dimension: data.dimension,
      streetNo: data.streetNo,
      plotNo: data.plotNo,
      RegNo: data.RegNo,
      price: data.price,
      unit: data.unit,
      ...(data.unit === 'marla'
        ? { marla_quantity: data.marla_quantity, size: '' }
        : { size: data.size, marla_quantity: '' })
    };

    // Trigger post request to store plot
    post(route('store.plot'), {
      data: formData,
      onSuccess: () => {
        // Success logic
      },
      onError: (errors) => {
        console.error('Error creating plot:', errors);
      },
    });
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData('category', e.target.value);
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
          <span className="font-medium text-[#0082BE]"> /</span> Create
        </h1>
      </div>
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
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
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
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
                  required
                  disabled={!isProjectSelected}
                >
                  <option value="" disabled>Select Block</option>
                  {filteredBlocks.map((block) => (
                    <option key={block.id} value={block.id}>{block.block_type_name} {block.name}</option>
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
                <label className="block text-sm font-medium text-gray-700">
                  {data.unit === 'marla' ? 'Marla Quantity' : 'Size'}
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
                      // Clear the other field when switching units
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
                {data.unit === 'marla' ?
                  (errors.marla_quantity && <p className="text-sm text-red-500">{errors.marla_quantity}</p>) :
                  (errors.size && <p className="text-sm text-red-500">{errors.size}</p>)
                }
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
                    onChange={(e) => setData('unit', e.target.value)}
                    className="mt-1 block w-28 rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
                    disabled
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
                    onChange={(e) => {
                      const value = e.target.value;
                      setData('price', value);
                      const num = parseInt(value, 10);
                      if (!isNaN(num)) {
                        setPriceInWords(getFullPriceInWords(num));
                      } else {
                        setPriceInWords('');
                      }
                    }}
                    placeholder="Enter price"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
                    required
                  />
                  <select
                    value={data.unit}
                    onChange={(e) => setData('unit', e.target.value)}
                    className="mt-1 block w-28 rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
                    disabled
                  >
                    <option value="sq ft">sq ft</option>
                    <option value="sq yrd">sq yrd</option>
                    <option value="marla">marla</option>
                  </select>
                  {priceInWords && (
                    <p className="text-sm text-gray-600 italic mt-1">{priceInWords}</p>
                  )}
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
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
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
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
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
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0082BE] focus:ring-[#0082BE] sm:text-sm"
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
                Create Article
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
