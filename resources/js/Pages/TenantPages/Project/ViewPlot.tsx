import MainLayout from '@/Layouts/TenantLayout';
import { useForm } from '@inertiajs/react';
import { Inertia } from '@inertiajs/inertia';
import React from 'react';
import axios from 'axios';

interface PlotInventory {
  id: number;
  size: { value: string; unit: string }[];
  dimension: { value: string; unit: string }[];
  street_number: string;
  plot_number: string;
  reg_number: string;
  price: { price: string; unit: string }[];
  project: { id: number; name: string }; 
  block: { id: number; name: string };
  plot_category: { id: number; name: string }; 
  created_at: string;
  updated_at: string;
  status: boolean;
}

interface CreateProps {
  single_plot_inventory: PlotInventory;
}

interface CreateComponent extends React.FC<CreateProps> {
  layout?: (page: React.ReactNode) => JSX.Element;
}

const Create: CreateComponent = ({ single_plot_inventory }) => {
  console.log(single_plot_inventory);

  const { data, setData, post, processing, errors, recentlySuccessful } = useForm({
    name: '',  
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    post(route('store.project'), {
      onSuccess: () => {
        setData('name', '');
      },
      onError: (errors) => {
        console.error('Error creating project:', errors);
      },
    });
  };

  const handleView = () => {
    window.location.href = route('view.project');
  };

  const handleUpdate = (id: string | number) => {
    window.location.href = route('plot_inventory.update', { id });
  };

  const handleDelete = (id: number) => {
    console.log('This is ID',id);
    if (window.confirm('Are you sure you want to delete this plot inventory?')) {axios.delete(`/tenant/delete_plot_inventory/${id}`)
        .then((response) => {
          console.log('Plot deleted successfully:', response.data);
          window.location.href = route('view.project');
        })
        .catch((error) => {
          console.error('Error deleting plot:', error.response ? error.response.data : error.message);
        });
    }
  };

  // Get the names of the related entities
  const projectName = single_plot_inventory.project?.name || 'N/A';
  const blockName = single_plot_inventory.block?.name || 'N/A';
  const plotCategoryName = single_plot_inventory.plot_category?.name || 'N/A';

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">View Plot Inventory</h1>

      {recentlySuccessful && (
        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
          Plot created successfully!
        </div>
      )}

      <div className="flex justify-left items-center">
        <div className="w-full max-w-2xl p-8 bg-white rounded-lg shadow-lg">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              {/* Plot Inventory Details (Display Only) */}
              <div>
                <label htmlFor="id" className="block text-sm font-medium text-gray-700">
                  ID
                </label>
                <input
                  type="text"
                  id="id"
                  value={single_plot_inventory.id}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="project" className="block text-sm font-medium text-gray-700">
                  Project
                </label>
                <input
                  type="text"
                  id="project"
                  value={projectName}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="block" className="block text-sm font-medium text-gray-700">
                  Block
                </label>
                <input
                  type="text"
                  id="block"
                  value={blockName}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="plot_category" className="block text-sm font-medium text-gray-700">
                  Plot Category
                </label>
                <input
                  type="text"
                  id="plot_category"
                  value={plotCategoryName}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="plot_number" className="block text-sm font-medium text-gray-700">
                  Plot Number
                </label>
                <input
                  type="text"
                  id="plot_number"
                  value={single_plot_inventory.plot_number}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="reg_number" className="block text-sm font-medium text-gray-700">
                  Reg Number
                </label>
                <input
                  type="text"
                  id="reg_number"
                  value={single_plot_inventory.reg_number}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="street_number" className="block text-sm font-medium text-gray-700">
                  Street Number
                </label>
                <input
                  type="text"
                  id="street_number"
                  value={single_plot_inventory.street_number}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="size" className="block text-sm font-medium text-gray-700">
                  Size (sq ft)
                </label>
                <input
                  type="text"
                  id="size"
                  value={single_plot_inventory.size[0]?.value || 'N/A'}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="dimension" className="block text-sm font-medium text-gray-700">
                  Dimension (sq ft)
                </label>
                <input
                  type="text"
                  id="dimension"
                  value={single_plot_inventory.dimension[0]?.value || 'N/A'}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700">
                  Price (per sq ft)
                </label>
                <input
                  type="text"
                  id="price"
                  value={`Rs- ${single_plot_inventory.price[0]?.price || 'N/A'} per sq ft`}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              {/* Status */}
              <div>
                <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                  Status
                </label>
                <input
                  type="text"
                  id="status"
                  value={single_plot_inventory.status ? 'Available' : 'Sold'}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
              </div>
            </div>

            {/* Buttons Section */}
            <div className="flex justify-start mt-6">
              <button
                type="button"
                onClick={handleView}
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 mr-2"
              >
                {processing ? 'Creating...' : 'View All'}
              </button>

              <button
                type="button"
                onClick={() => handleUpdate(single_plot_inventory.id)}
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-yellow-500 hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 mr-2"
              >
                {processing ? 'Updating...' : 'Update'}
              </button>

              <button
                type="button"
                onClick={() => handleDelete(single_plot_inventory.id)}
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                {processing ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

Create.layout = (page: React.ReactNode) => <MainLayout title="Create Tenant">{page}</MainLayout>;

export default Create;
