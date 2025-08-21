import { Link, router, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import FilterBar from '@/Components/FilterBar/FilterBar';
import Pagination from '@/Components/Pagination/Pagination';
import Table from '@/Components/Table/Table';
import { Eye, Pencil, Trash2, PlusCircle, Download } from 'lucide-react';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import { useState } from 'react';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';

interface Props {
  logs: {
        data: {
           id: number;
            user_id: number;
            entity_type: string;
            message: string;
        }[];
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
  const { logs } = usePage<{ logs: Props['logs'] }>().props;
  console.log(logs.data);
    const [deleteDialog, setDeleteDialog] = useState<{
        isOpen: boolean;
        logId: number | null;
    }>({
        isOpen: false,
        logId: null
    });

    const handleDelete = (logId: number) => {
        setDeleteDialog({
            isOpen: true,
            logId
        });
    };

    const handleConfirmDelete = () => {
        if (deleteDialog.logId) {
            router.delete(route('logs.destroy', deleteDialog.logId));
        }
    };

    const handleCloseDelete = () => {
        setDeleteDialog(prev => ({ ...prev, isOpen: false }));
    };

    return (
        <div>
            <h1 className="mb-8 text-xl font-bold">Logs</h1>
            {/* <div className="flex items-center justify-between mb-6">
                <FilterBar />
                <LinkButton href={route('accounts.create')} className="ml-4">
                Create Account
                </LinkButton>
            </div> */}
            <Table
                columns={[
                    { label: '#', name: 'id', renderCell: row => row.id },
                    {
                        label: 'User',
                        name: 'user',
                        renderCell: row => row.user.name
                    },
                    {
                        label: 'Entity Type',
                        name: 'entity_type',
                        renderCell: row => row.entity_type
                    },
                    {
                      label: 'Date',
                      name: 'created_at',
                      renderCell: row =>
                        new Date(row.created_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        }),
                    },
                    {
                      label: 'Time',
                      name: 'created_at',
                      renderCell: row =>
                        new Date(row.created_at).toLocaleTimeString('en-US', {
                          hour12: false,   // 24-hour format
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit',
                        }),
                    },
                    {
                        label: 'Details',
                        name: 'message',
                        renderCell: row => row.message
                    },

                ]}
                rows={logs.data}
                pagination={logs}

            />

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
    <MainLayout title="Logs" children={page} />
);

export default Index;
