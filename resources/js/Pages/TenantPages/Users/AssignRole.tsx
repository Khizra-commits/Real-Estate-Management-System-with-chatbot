import React from 'react';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import FieldGroup from '@/Components/Form/FieldGroup';
import SelectInput from '@/Components/Form/SelectInput';
import LoadingButton from '@/Components/Button/LoadingButton';
import { User, Role } from '@/types';

const AssignRole = () => {
  const { user, roles } = usePage<{ user: User; roles: Role[] }>().props;

  const { data, setData, errors, post, processing } = useForm({
    role: '',
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    post(route('users.assign-role.store', user.id));
  }

  return (
    <div>
      <Head title={`Assign Role - ${user.name}`} />
      <div className="flex justify-start max-w-lg mb-8">
        <h1 className="text-3xl font-bold">
          <Link
            href={route('users')}
            className="text-indigo-600 hover:text-indigo-700"
          >
            Users
          </Link>
          <span className="mx-2 font-medium text-indigo-600">/</span>
          Assign Role to {user.name}
        </h1>
      </div>
      <div className="max-w-2xl overflow-hidden bg-white rounded shadow">
        <form onSubmit={handleSubmit}>
          <div className="grid gap-8 p-8">
            <FieldGroup label="Select Role" name="role" error={errors.role}>
              <SelectInput
                name="role"
                error={errors.role}
                value={data.role}
                onChange={(e) => setData('role', e.target.value)}
                options={[
                  { value: '', label: 'Select a role' },
                  ...roles.map((role) => ({
                    value: role.name,
                    label: role.name,
                  }))
                ]}
              />
            </FieldGroup>
          </div>
          <div className="flex items-center px-8 py-4 bg-gray-100 border-t border-gray-200">
            <LoadingButton
              loading={processing}
              type="submit"
              className="ml-auto btn-indigo"
            >
              Assign Role
            </LoadingButton>
          </div>
        </form>
      </div>
    </div>
  );
};

AssignRole.layout = (page: React.ReactNode) => <MainLayout children={page} />;

export default AssignRole;
