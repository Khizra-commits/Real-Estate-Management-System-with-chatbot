import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import FieldGroup from '@/Components/Form/FieldGroup';
import SelectInput from '@/Components/Form/SelectInput';
import LoadingButton from '@/Components/Button/LoadingButton';
import { User } from '@/types';
import React, { useState } from 'react';

interface Permission {
    id?: number;
    name: string;
    module: string;
}
interface AssignPermissionProps {
    permissions: Permission[];
    user: User;
}

const AssignPermission: React.FC<AssignPermissionProps> = ({ permissions, user }) => {
    const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

    const handleCheckboxChange = (permissionName: string) => {
        setSelectedPermissions((prev) =>
            prev.includes(permissionName)
                ? prev.filter((name) => name !== permissionName)
                : [...prev, permissionName]
        );
    };

    const groupedPermissions: Record<string, Permission[]> = {};

permissions.forEach((perm) => {
    if (!groupedPermissions[perm.module]) {
        groupedPermissions[perm.module] = [];
    }
    groupedPermissions[perm.module].push(perm);
});

    return (
      <div className="p-4">
          <div>
              <h1 className="mb-6 text-2xl font-bold">
                  <Link
                      href={route('users')}
                      className="text-indigo-600 hover:text-indigo-700"
                  >
                      Employees
                  </Link>
                  <span className="font-medium text-indigo-600"> /</span> Assign Permissions
              </h1>
          </div>

          <form
              onSubmit={(e) => {
                  e.preventDefault();
                  router.post(route('permissions.assign', user.id), {
                      permissions: selectedPermissions,
                  });
              }}
          >
              <div className="max-w-5xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100 p-6">
                  {/* <div className="space-y-2">
                      {permissions.map((permission) => (
                          <div key={permission.name} className="flex items-center">
                              <input
                                  type="checkbox"
                                  id={permission.name}
                                  name="permissions"
                                  value={permission.name}
                                  checked={selectedPermissions.includes(permission.name)}
                                  onChange={() => handleCheckboxChange(permission.name)}
                                  className="mr-2"
                              />
                              <label htmlFor={permission.name}>
                                  <strong>{permission.module}</strong>: {permission.name}
                              </label>
                          </div>
                      ))}
                  </div> */}
                  <div className="space-y-6">
    {Object.keys(groupedPermissions).map((module) => (
        <div key={module}>
            <h2 className="text-lg font-semibold mb-2 text-gray-700">{module}</h2>
            <div className="space-y-1">
                {groupedPermissions[module].map((permission) => (
                    <div key={permission.name} className="flex items-center">
                        <input
                            type="checkbox"
                            id={permission.name}
                            name="permissions"
                            value={permission.name}
                            checked={selectedPermissions.includes(permission.name)}
                            onChange={() => handleCheckboxChange(permission.name)}
                            className="mr-2"
                        />
                        <label htmlFor={permission.name}>{permission.name}</label>
                    </div>
                ))}
            </div>
        </div>
    ))}
</div>


                  <div className="mt-6">
                      <LoadingButton type="submit" className="btn btn-primary">
                          Assign Permissions
                      </LoadingButton>
                  </div>
              </div>
          </form>
      </div>
    );
};
AssignPermission.layout = (page: React.ReactNode) => <MainLayout children={page} />;

export default AssignPermission;
