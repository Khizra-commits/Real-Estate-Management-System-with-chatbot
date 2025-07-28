import { Link, router, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import FilterBar from '@/Components/FilterBar/FilterBar';
import Pagination from '@/Components/Pagination/Pagination';
import Table from '@/Components/Table/Table';
import { Eye, Pencil, Trash2, X, Check } from 'lucide-react';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import { useState } from 'react';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';

interface Props {
  vouchers: {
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
  const { vouchers } = usePage<{ vouchers: Props['vouchers'] }>().props;
    console.log(vouchers);
    const [deleteDialog, setDeleteDialog] = useState<{
        isOpen: boolean;
        voucherId: number | null;
    }>({
        isOpen: false,
        voucherId: null
    });

    const handleDelete = (voucherId: number) => {
        setDeleteDialog({
            isOpen: true,
            voucherId
        });
    };

    const handleConfirmDelete = () => {
        if (deleteDialog.voucherId) {
            router.delete(route('vouchers.destroy', deleteDialog.voucherId));
        }
    };

    const handleCloseDelete = () => {
        setDeleteDialog(prev => ({ ...prev, isOpen: false }));
    };

    return (
        <div>
            <h1 className="mb-8 text-xl font-bold">Vouchers</h1>
            <div className="flex items-center justify-between mb-6">
                <FilterBar />
                <LinkButton href={route('vouchers.create')} className="ml-4">
                  Create Voucher
                </LinkButton>
            </div>
            <Table
                columns={[
                    { label: '#', name: 'id', renderCell: row => row.id },
                    {
                        label: 'Voucher Type',
                        name: 'type',
                        renderCell: row => row.voucher_type
                    },
                    {
                        label: 'Total Amount',
                        name: 'total_amount',
                        renderCell: row => row.total_amount
                    },
                    {
                        label: 'Status',
                        name: 'status',
                        renderCell: row => (
                            <span
                                className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                    row.status === 'pending'
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : row.status === 'approved'
                                    ? 'bg-green-100 text-green-800'
                                    : row.status === 'rejected'
                                    ? 'bg-red-100 text-red-800'
                                    : ''
                                }`}
                            >
                                {row.status}
                            </span>
                        )
                    },
                    {
                        label: 'Debit',
                        name: 'debit',
                        renderCell: row => (
                            <div>
                                {row.journals && row.journals.length > 0 ? (
                                    row.journals.map((journal: any, index: number) => (
                                        <div key={index} className="border border-gray-300 p-1">{journal.debit}</div>
                                    ))
                                ) : (
                                    'N/A'
                                )}
                            </div>
                        )
                    },
                    {
                        label: 'Credit',
                        name: 'credit',
                        renderCell: row => (
                            <div>
                                {row.journals && row.journals.length > 0 ? (
                                    row.journals.map((journal: any, index: number) => (
                                        <div key={index} className="border border-gray-300 p-1">{journal.credit}</div>
                                    ))
                                ) : (
                                    'N/A'
                                )}
                            </div>
                        )
                    },
                    {
                        label: 'Actions',
                        name: 'actions',
                        renderCell: row => (
                          <div className="flex items-center space-x-3">
                              <button
                                  onClick={() => router.post(route('vouchers.approve', row.id))}
                                  className="text-green-600 hover:text-green-800 disabled:cursor-not-allowed disabled:text-gray-400"
                                  disabled={row.status !== 'pending'}
                                  title="Approve"
                                  type="button"
                              >
                                  <Check size={18} />
                              </button>
                              <button
                                  onClick={() => router.post(route('vouchers.deny', row.id))}
                                  className="text-red-600 hover:text-red-800 disabled:cursor-not-allowed disabled:text-gray-400"
                                  disabled={row.status !== 'pending'}
                                  title="Deny"
                                  type="button"
                              >
                                  <X size={18} />
                              </button>

                              {/* <Link
                                  href={route('vouchers.show', row.id)}
                                  className="text-blue-600 hover:text-blue-800"
                                  title="View Details"
                              >
                                  <Eye size={18} />
                              </Link> */}
                              {/* <Link
                                  href={route('vouchers.edit', row.id)}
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
                              </button> */}
                          </div>
                        )
                    }
                ]}
                rows={vouchers.data}
            />
            <Pagination links={vouchers.links} />

            <ConfirmationDialog
                isOpen={deleteDialog.isOpen}
                onClose={handleCloseDelete}
                onConfirm={handleConfirmDelete}
                title="Delete Voucher"
                message="Are you sure you want to delete this voucher? This action cannot be undone."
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
    <MainLayout title="Vouchers" children={page} />
);

export default Index;
