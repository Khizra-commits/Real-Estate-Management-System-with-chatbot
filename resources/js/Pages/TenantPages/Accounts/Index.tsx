import { Link, router, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import FilterBar from '@/Components/FilterBar/FilterBar';
import Pagination from '@/Components/Pagination/Pagination';
import Table from '@/Components/Table/Table';
import { Eye, Pencil, Trash2, PlusCircle, Download } from 'lucide-react';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import { useState } from 'react';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';

interface Account {
    id: number;
    code: string;
    name: string;
    closing_balance: number;
    nature: string;
}

interface Props {
  accounts: {
        data: Account[];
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
  const { accounts } = usePage<{ accounts: Props['accounts'] }>().props;
  console.log(accounts.data);
    const [deleteDialog, setDeleteDialog] = useState<{
        isOpen: boolean;
        accountId: number | null;
    }>({
        isOpen: false,
        accountId: null
    });

    const handleDelete = (accountId: number) => {
        setDeleteDialog({
            isOpen: true,
            accountId
        });
    };

    const handleConfirmDelete = () => {
        if (deleteDialog.accountId) {
            router.delete(route('accounts.destroy', deleteDialog.accountId));
        }
    };

    const handleCloseDelete = () => {
        setDeleteDialog(prev => ({ ...prev, isOpen: false }));
    };

    return (
        <div>
            <h1 className="mb-8 text-3xl font-bold">Accounts</h1>
            <div className="flex items-center justify-between mb-6">
                <FilterBar />
                <LinkButton href={route('accounts.create')} className="ml-4">
                Create Account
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
                        label: 'Type',
                        name: 'type',
                        renderCell: row => {
                            if (row.type === 'bank') {
                                return (
                                    <span>
                                        {row.type} ({row.bank.bank_name})
                                    </span>
                                );
                            }
                            return row.type;
                        }
                    },
                    {
                        label: 'Closing Balance',
                        name: 'closing_balance',
                        renderCell: row => row.closing_balance
                    },
                    {
                        label: 'Nature',
                        name: 'nature',
                        renderCell: row => row.nature
                    },
                    {
                        label: 'Actions',
                        name: 'actions',
                        renderCell: row => (
                            <div className="flex items-center space-x-3">
                                {/* <Link
                                    href={route('accounts.show', row.id)}
                                    className="text-blue-600 hover:text-blue-800"
                                    title="View Details"
                                >
                                    <Eye size={18} />
                                </Link> */}
                                <Link
                                    href={route('accounts.opening-balance', row.id)}
                                    className="text-blue-600 hover:text-blue-800"
                                    title="Add Opening Balance"
                                >
                                    <PlusCircle size={18} />
                                </Link>
                                <Link
                                    href={route('accounts.edit', row.id)}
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
                rows={accounts.data}
            />
            <Pagination links={accounts.links} />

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
    <MainLayout title="Accounts" children={page} />
);

export default Index;
