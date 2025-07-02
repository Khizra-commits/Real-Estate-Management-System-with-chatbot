import { Link, router, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import FilterBar from '@/Components/FilterBar/FilterBar';
import Pagination from '@/Components/Pagination/Pagination';
import Table from '@/Components/Table/Table';
import { Eye, Pencil, Trash2, Plus, Download, Check } from 'lucide-react'; // Add Download icon
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import { useState } from 'react';

interface Props {
    cancelBookings: {
        data: [];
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
    const { cancelBookings } = usePage<{ cancelBookings: Props['cancelBookings'] }>().props;
    const [deleteDialog, setDeleteDialog] = useState<{
        isOpen: boolean;
        cancelBookingId: number | null;
    }>({
        isOpen: false,
        cancelBookingId: null
    });

    const handleDelete = (cancelBookingId: number) => {
        setDeleteDialog({
            isOpen: true,
            cancelBookingId
        });
    };

    const handleConfirmDelete = () => {
        if (deleteDialog.cancelBookingId) {
            router.delete(route('bookings.destroy', deleteDialog.cancelBookingId));
        }
    };

    const handleCloseDelete = () => {
        setDeleteDialog(prev => ({ ...prev, isOpen: false }));
    };

    return (
        <div>
            <h1 className="mb-8 text-3xl font-bold">Cancel Bookings</h1>
            <div className="flex items-center justify-between mb-6">
                <FilterBar />
                {/* <LinkButton href={route('bookings.create')} className="ml-4">
                Create Booking
                </LinkButton> */}
            </div>
            <Table
                columns={[
                    { label: 'Registry', name: 'registry', renderCell: row => row.booking?.registry ?? '-' },
                    {
                        label: 'Plot',
                        name: 'plot',
                        renderCell: row => row.booking?.plot?.plot_number ?? '-'
                    },
                    {
                        label: 'Customer',
                        name: 'customer',
                        renderCell: row => row.booking?.customer?.name ?? '-'
                    },
                    {
                        label: 'Date',
                        name: 'booking_date',
                        renderCell: (row) =>
                            row.booking?.booking_date
                                ? new Date(row.booking.booking_date).toISOString().split('T')[0]
                                : '-'
                    },
                    {
                        label: 'Status',
                        name: 'status',
                        renderCell: row => (
                            <span className={`px-2 py-1 rounded-full text-xs ${
                                row.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                row.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                row.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                'bg-gray-100 text-gray-800'
                            }`}>
                                {row.status}
                            </span>
                        )
                    },
                    {
                      label: 'Agreed Amount',
                      name: 'agreed_amount',
                      renderCell: (row) =>
                              row.booking?.agreed_amount
                                  ? `Rs ${Number(row.booking.agreed_amount).toFixed(2)}`
                                  : '-'
                    },
                    {
                        label: 'Actions',
                        name: 'actions',
                        renderCell: row => (
                            <div className="flex items-center space-x-3">
                                <button
                                  onClick={() => router.post(route('cancel-bookings.approve', row.id))}
                                  className="text-green-600 hover:text-green-800 disabled:cursor-not-allowed disabled:text-gray-400"
                                  disabled={row.status !== 'pending'}
                                  title="Approve"
                                  type="button"
                                >
                                    <Check size={18} />
                                </button>
                                <a
                                    href={route('cancel-bookings.show', row.id)} // Backend route to generate and serve the PDF
                                    className="text-green-600 hover:text-green-800"
                                    title="View Cancel Booking Form"
                                    target="_blank" // Open in a new tab
                                    rel="noopener noreferrer"
                                >
                                    <Download size={18} />
                                </a>
                            </div>
                        )
                    }
                ]}
                rows={cancelBookings.data}
            />
            <Pagination links={cancelBookings.links} />

            <ConfirmationDialog
                isOpen={deleteDialog.isOpen}
                onClose={handleCloseDelete}
                onConfirm={handleConfirmDelete}
                title="Delete Booking"
                message="Are you sure you want to delete this booking? This action cannot be undone."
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
    <MainLayout title="Cancel Bookings" children={page} />
);

export default Index;
