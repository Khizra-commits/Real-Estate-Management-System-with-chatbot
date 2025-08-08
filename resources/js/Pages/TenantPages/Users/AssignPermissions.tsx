import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import FieldGroup from '@/Components/Form/FieldGroup';
import SelectInput from '@/Components/Form/SelectInput';
import LoadingButton from '@/Components/Button/LoadingButton';
import { User } from '@/types';
import React, { useState } from 'react';
import { ArrowBigDown, ArrowDown, ChevronDown } from 'lucide-react';

interface Permission {
    id?: number;
    name: string;
    module: string;
}
interface AssignPermissionProps {
    permissions: Permission[];
    user: User;
    assignedPermissions?: string[];
}

const AssignPermission: React.FC<AssignPermissionProps> = ({ permissions, user, assignedPermissions }) => {
    const [selectedPermissions, setSelectedPermissions] = useState<string[]>(assignedPermissions || []);
    const [openModules, setOpenModules] = useState<Record<string, boolean>>({});

    const handleCheckboxChange = (permissionName: string) => {
        setSelectedPermissions((prev) =>
            prev.includes(permissionName)
                ? prev.filter((name) => name !== permissionName)
                : [...prev, permissionName]
        );
    };

    const toggleModule = (module: string) => {
        setOpenModules(prev => ({ ...prev, [module]: !prev[module] }));
    };

    const groupedPermissions: Record<string, Permission[]> = {};
    permissions.forEach((perm) => {
        if (!groupedPermissions[perm.module]) {
            groupedPermissions[perm.module] = [];
        }
        groupedPermissions[perm.module].push(perm);
    });

    const handleSelectAll = (module: string) => {
      const modulePermissions = groupedPermissions[module].map(p => p.name);
      const allSelected = modulePermissions.every(name => selectedPermissions.includes(name));

      setSelectedPermissions(prev =>
          allSelected
              ? prev.filter(name => !modulePermissions.includes(name)) // Uncheck all
              : [...new Set([...prev, ...modulePermissions])] // Check all (avoid duplicates)
      );
    };

    return (
        <div className="p-4">
            <div>
                <h1 className="mb-6 text-xl font-bold">
                    <Link
                        href={route('users')}
                        className="text-[#0082BE] hover:text-[#0076A8]"
                    >
                        Employees
                    </Link>
                    <span className="font-medium text-[#0082BE]"> /</span> Assign Permissions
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
                <div className="max-w-3xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100 p-6">
                    <div className="space-y-4">
                        {Object.keys(groupedPermissions).map((module) => (
                            <div key={module} className="border border-gray-200 rounded">
                                <button
                                    type="button"
                                    onClick={() => toggleModule(module)}
                                    className="w-full text-left px-4 py-2 bg-gray-100 hover:bg-gray-200 font-semibold text-sm rounded-t flex align-center justify-between"
                                >
                                    {module}
                                  <ChevronDown
                                    size={15}
                                    className={`text-[#0082BE] transition-transform duration-160 ${openModules[module] ? 'rotate-180' : ''}`}
                                  />
                                </button>
                                {openModules[module] && (
                                  <div className="px-4 py-2 space-y-1">
                                    <div className="flex items-center mb-2">
                                      <input
                                        type="checkbox"
                                        id={`select-all-${module}`}
                                        checked={groupedPermissions[module].every(p => selectedPermissions.includes(p.name))}
                                        onChange={() => handleSelectAll(module)}
                                        className="mr-2"
                                      />
                                      <label htmlFor={`select-all-${module}`} className="text-xs font-semibold">
                                        Select All
                                      </label>
                                    </div>

                                    {groupedPermissions[module].map((permission) => (
                                      <div key={permission.name} className="flex items-center">
                                        <input
                                          type="checkbox"
                                          id={permission.name}
                                          name="permissions"
                                          value={permission.name}
                                          checked={selectedPermissions.includes(permission.name)}
                                          onChange={() => handleCheckboxChange(permission.name)}
                                          className="mr-2 text-xs"
                                        />
                                        <label className="text-xs" htmlFor={permission.name}>
                                          {permission.name}
                                        </label>
                                      </div>
                                    ))}
                                  </div>
                                )}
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
