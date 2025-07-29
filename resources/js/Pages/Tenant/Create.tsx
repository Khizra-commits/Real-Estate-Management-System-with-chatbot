import LoadingButton from '@/Components/Button/LoadingButton';
import { CheckboxInput } from '@/Components/Form/CheckboxInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import TextInput from '@/Components/Form/TextInput';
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

  const handleModuleChange = (module, checked) => {
    const moduleId = module.id.toString();
    const updatedModules = checked
      ? [...data.modules, moduleId]
      : data.modules.filter(id => id !== moduleId);

    setData('modules', updatedModules);
  };

  return (
    <div>
      <div>
          <h1 className="mb-6 text-xl font-bold">
              <Link
                  href={route('tenants')}
                  className="text-[#00648E] hover:text-[#0076A8]"
              >
                  Tenants
              </Link>
              <span className="font-medium text-indigo-600"> /</span> Create
          </h1>
      </div>
      <div className="max-w-4xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
        <form onSubmit={handleSubmit}>

          <div className="grid gap-5 p-6 lg:grid-cols-2">
            <div className="col-span-3">
                <h2 className="mb-2 text-sm font-semibold text-gray-800 border-b border-[#0082BE]">Add Tenant</h2>
            </div>

            <FieldGroup label="Name *" name="name">
              <TextInput
                name="name"
                required
                value={data.name}
                onChange={(e) => setData('name', e.target.value)}
                placeholder="Enter Name"
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
            </FieldGroup>


            <FieldGroup label="Select Modules *" name="modules">
              <div className="flex flex-wrap gap-2">
                {modules.map((module) => (
                  <CheckboxInput
                    key={module.id}
                    name={`modules[${module.id}]`}
                    label={module.name}
                    checked={data.modules.includes(module.id.toString())}
                    onChange={(e) => handleModuleChange(module, e.target.checked)}
                  />
                ))}
              </div>
              {errors.modules && <p className="text-sm text-red-500">{errors.modules}</p>}
            </FieldGroup>

          </div>

          <div className="flex items-center justify-end px-6 py-2 bg-gray-50 border-t border-gray-200">
              <LoadingButton
                  loading={processing}
                  type="submit"
                  className="btn-indigo"
              >
                  Create Tenant
              </LoadingButton>
          </div>

        </form>
      </div>
    </div>
  );
};

Create.layout = (page: React.ReactNode) => <MainLayout title="Create Tenant">{page}</MainLayout>;

export default Create;
