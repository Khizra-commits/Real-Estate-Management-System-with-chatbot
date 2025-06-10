import { useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import React, {useState} from 'react';
interface Module {
  id: number;
  name: string;
}
interface Tenant {
  id: number;
  name: string;
  modules: Module[];
}

const Edit = ({ tenant, modules }: { tenant: Tenant; modules: Module[] }) => {
  const { data, setData, put, processing, errors } = useForm({
    name: tenant.name || '',
    modules: tenant.modules.map((m) => m.id.toString()) || [],
  });
  const [clientErrors, setClientErrors] = useState<{ modules?: string }>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setClientErrors({});
    // Clear client error when a module is selected or unselected
    if (data.modules.length > 0) {
      setClientErrors((prev) => ({ ...prev, modules: undefined }));
    }

    put(route('tenants.update', tenant.id), {
      onSuccess: () => {
        // alert('Tenant created successfully!');
        // window.location.reload();
      },
      onError: (errors) => {
        console.error('Error creating tenant:', errors);
      },
    });
  };

  const handleModuleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    if (checked) {
      setData('modules', [...data.modules, value]);
    } else {
      setData(
        'modules',
        data.modules.filter((module) => module !== value)
      );
    }
     if (data.modules.length === 0) {
      setClientErrors({ modules: 'Please select at least one module.' });
      return;
    }
  };
  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Update Tenant</h1>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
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
            <label className="block text-sm font-medium text-gray-700">Allow Modules</label>
            <div className="mt-3 flex flex-wrap gap-4">
              {modules.map((module) => (
                <div key={module.id} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`module-${module.id}`}
                    value={module.id.toString()}
                    checked={data.modules.includes(module.id.toString())}
                    onChange={handleModuleChange}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <label htmlFor={`module-${module.id}`} className="ml-2 text-sm text-gray-700">
                    {module.name}
                  </label>
                </div>
              ))}
            </div>
            {errors.modules && <p className="text-sm text-red-500">{errors.modules}</p>}
          </div>
        </div>

        <div className="flex justify-start mt-6">
          <button
            type="submit"
            disabled={processing}
            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            {processing ? 'Updating...' : 'Update Tenant'}
          </button>
        </div>
      </form>
    </div>
  );
};

// Set the layout for Inertia.js
Edit.layout = (page: React.ReactNode) => <MainLayout title="Edit Tenant">{page}</MainLayout>;

export default Edit;
