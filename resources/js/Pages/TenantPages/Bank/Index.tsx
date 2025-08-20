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
  banks: {
        data: any;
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
  const { banks } = usePage<{ banks: Props['banks'] }>().props;
    const [deleteDialog, setDeleteDialog] = useState<{
        isOpen: boolean;
        bankId: number | null;
    }>({
        isOpen: false,
        bankId: null
    });

    const handleDelete = (bankId: number) => {
        setDeleteDialog({
            isOpen: true,
            bankId
        });
    };

    const handleConfirmDelete = () => {
        if (deleteDialog.bankId) {
            router.delete(route('accounts.destroy', deleteDialog.bankId));
        }
    };

    const handleCloseDelete = () => {
        setDeleteDialog(prev => ({ ...prev, isOpen: false }));
    };

    return (
        <div>
            <h1 className="mb-8 text-xl font-bold">Banks</h1>
            <div className="flex items-center justify-between mb-6">
                <FilterBar />
                <LinkButton href={route('banks.create')} className="ml-4">
                Create Bank
                </LinkButton>
            </div>
            <Table
                columns={[
                    {label: '#', name: 'id', renderCell: row => row.id },
                    {label: 'Title', name: 'title', renderCell: row => row.title},
                    {label: 'Account No', name: 'account_no', renderCell: row => row.account_no},
                    {label: 'Branch Code', name: 'branch_code', renderCell: row => row.branch_code},
                    {label: 'Swift Code', name: 'swift_code', renderCell: row => row.swift_code},
                    {label: 'Bank Name', name: 'bank_name', renderCell: row => row.bank_name},
                    {label: 'Location', name: 'location', renderCell: row => row.location},

                    {
                        label: 'Actions',
                        name: 'actions',
                        renderCell: row => (
                            <div className="flex items-center space-x-3">

                                <Link
                                    href={route('banks.edit', row.id)}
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
                rows={banks.data}
                pagination={banks}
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
    <MainLayout title="Banks" children={page} />
);

export default Index;
