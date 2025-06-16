import { Link, router, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import FilterBar from '@/Components/FilterBar/FilterBar';
import Pagination from '@/Components/Pagination/Pagination';
import Table from '@/Components/Table/Table';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import { useState } from 'react';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';

interface Department {
    id: number;
    code: string;
    name: string;
    status: string;
}

interface Props {
  departments: {
        data: Department[];
        current_page: number;
        last_page: number;
        total: number;
        links: Array<{
            url: string | null;
            label: string;
            active: boolean;
        }>;
    };
}

const Index = () => {
  const { departments } = usePage<{ departments: Props['departments'] }>().props;
  console.log(departments.data);
    const [deleteDialog, setDeleteDialog] = useState<{
        isOpen: boolean;
        departmentId: number | null;
    }>({
        isOpen: false,
        departmentId: null
    });

    const handleDelete = (departmentId: number) => {
        setDeleteDialog({
            isOpen: true,
            departmentId
        });
    };

    const handleConfirmDelete = () => {
        if (deleteDialog.departmentId) {
            router.delete(route('departments.destroy', deleteDialog.departmentId));
        }
    };

    const handleCloseDelete = () => {
        setDeleteDialog(prev => ({ ...prev, isOpen: false }));
    };

    return (
        <div>
            <h1 className="mb-8 text-3xl font-bold">Departments</h1>
            <div className="flex items-center justify-between mb-6">
                <FilterBar />
                <LinkButton href={route('departments.create')} className="ml-4">
                Create Department
                </LinkButton>
            </div>
            <Table
                columns={[
                    { label: '#', name: 'id', renderCell: row => row.id },
                    {
                        label: 'Code',
                        name: 'code',
                        renderCell: row => row.code
                    },
                    {
                        label: 'Name',
                        name: 'name',
                        renderCell: row => row.name
                    },
                    {
                        label: 'Status',
                        name: 'status',
                        renderCell: row => row.status
                    },
                    {
                        label: 'Actions',
                        name: 'actions',
                        renderCell: row => (
                            <div className="flex items-center space-x-3">
                                <Link
                                    href={route('departments.edit', row.id)}
                                    className="text-green-600 hover:text-green-800"
                                    title="Edit"
                                >
                                    <Pencil size={18} />
                                </Link>
                                <button
                                    onClick={() => handleDelete(row.id)}
                                    className="text-red-600 hover:text-red-800"
                                    title="Delete"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        )
                    }
                ]}
                rows={departments.data}
            />
            <Pagination links={departments.links} />

            <ConfirmationDialog
                isOpen={deleteDialog.isOpen}
                onClose={handleCloseDelete}
                onConfirm={handleConfirmDelete}
                title="Delete Account"
                message="Are you sure you want to delete this account? This action cannot be undone."
                confirmText="Delete"
                type="danger"
            />
        </div>
    );
};

/**
 * Persistent Layout (Inertia.js)
 *
 * [Learn more](https://inertiajs.com/pages#persistent-layouts)
 */
Index.layout = (page: React.ReactNode) => (
    <MainLayout title="Departments" children={page} />
);

export default Index;
