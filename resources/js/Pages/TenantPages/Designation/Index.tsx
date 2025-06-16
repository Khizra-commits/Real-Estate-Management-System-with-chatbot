import { Link, router, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import FilterBar from '@/Components/FilterBar/FilterBar';
import Pagination from '@/Components/Pagination/Pagination';
import Table from '@/Components/Table/Table';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import { useState } from 'react';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';

interface Designation {
    id: number;
    code: string;
    name: string;
    status: string;
}

interface Props {
  designations: {
        data: Designation[];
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
  const { designations } = usePage<{ designations: Props['designations'] }>().props;
  console.log(designations.data);
    const [deleteDialog, setDeleteDialog] = useState<{
        isOpen: boolean;
        designationId: number | null;
    }>({
        isOpen: false,
        designationId: null
    });

    const handleDelete = (designationId: number) => {
        setDeleteDialog({
            isOpen: true,
            designationId
        });
    };

    const handleConfirmDelete = () => {
        if (deleteDialog.designationId) {
            router.delete(route('designations.destroy', deleteDialog.designationId));
        }
    };

    const handleCloseDelete = () => {
        setDeleteDialog(prev => ({ ...prev, isOpen: false }));
    };

    return (
        <div>
            <h1 className="mb-8 text-3xl font-bold">Designations</h1>
            <div className="flex items-center justify-between mb-6">
                <FilterBar />
                <LinkButton href={route('designations.create')} className="ml-4">
                Create Designation
                </LinkButton>
            </div>
            <Table
                columns={[
                    { label: '#', name: 'id', renderCell: row => row.id },
                    {
                        label: 'Title',
                        name: 'title',
                        renderCell: row => row.title
                    },
                    {
                        label: 'Actions',
                        name: 'actions',
                        renderCell: row => (
                            <div className="flex items-center space-x-3">
                                <Link
                                    href={route('designations.edit', row.id)}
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
                rows={designations.data}
            />
            <Pagination links={designations.links} />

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
    <MainLayout title="designations" children={page} />
);

export default Index;
