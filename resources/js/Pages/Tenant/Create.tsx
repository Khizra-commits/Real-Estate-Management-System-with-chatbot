import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';
import MainLayout from '@/Layouts/MainLayout';
import { useForm, Link } from '@inertiajs/react';
import React, {useState} from 'react';

interface Module {
  id: number;
  name: string;
}

const Create = ({ modules }: { modules: Module[] }) => {
  const { data, setData, post, processing, errors} = useForm({
    name: '',
    modules: [] as string[],
  });
  const [clientErrors, setClientErrors] = useState<{ modules?: string }>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setClientErrors({});

    // Clear client error when a module is selected or unselected
    if (data.modules.length > 0) {
      setClientErrors((prev) => ({ ...prev, modules: undefined }));
    }
    post(route('tenants.store'), {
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
      <div>
          <h1 className="mb-6 text-2xl font-bold">
              <Link
                  href={route('tenants')}
                  className="text-[#00648E] hover:text-[#0076A8]"
              >
                  Tenants
              </Link>
              <span className="font-medium text-indigo-600"> /</span> Create
          </h1>
      </div>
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
            className="btn-indigo"
          >
            {processing ? 'Creating...' : 'Create Tenant'}
          </button>
        </div>
      </form>
    </div>
  );
};

Create.layout = (page: React.ReactNode) => <MainLayout title="Create Tenant">{page}</MainLayout>;

export default Create;
