import { Link, router, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import FilterBar from '@/Components/FilterBar/FilterBar';
import Pagination from '@/Components/Pagination/Pagination';
import Table from '@/Components/Table/Table';
import { Eye, Pencil, Trash2, Download, ArrowLeftRight  } from 'lucide-react'; // Add Download icon
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import { useState } from 'react';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';

interface Booking {
    id: number;
    registry: string;
    booking_date: string;
    status: string;
    total_price: number;
    payment_type: string;
    plot: {
        id: number;
        plot_number: string;
    };
    customer: {
        id: number;
        name: string;
    };
}

interface Props {
    bookings: {
        data: Booking[];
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
    const { bookings } = usePage<{ bookings: Props['bookings'] }>().props;
    const [deleteDialog, setDeleteDialog] = useState<{
        isOpen: boolean;
        bookingId: number | null;
    }>({
        isOpen: false,
        bookingId: null
    });

    const handleDelete = (bookingId: number) => {
        setDeleteDialog({
            isOpen: true,
            bookingId
        });
    };

    const handleConfirmDelete = () => {
        if (deleteDialog.bookingId) {
            router.delete(route('bookings.destroy', deleteDialog.bookingId));
        }
    };

    const handleCloseDelete = () => {
        setDeleteDialog(prev => ({ ...prev, isOpen: false }));
    };

    return (
        <div>
            <h1 className="mb-8 text-xl font-bold">Plot Bookings</h1>
            <div className="flex items-center justify-between mb-6">
                <FilterBar />
                <LinkButton href={route('bookings.create')} className="ml-4">
                Create Booking
                </LinkButton>
            </div>
            <Table
                columns={[
                    { label: 'Registry', name: 'registry' },
                    {
                        label: 'Plot',
                        name: 'plot',
                        renderCell: row => row.plot.plot_number
                    },
                    {
                        label: 'Customer',
                        name: 'customer',
                        renderCell: row => row.customer.name
                    },
                    {
                        label: 'Date',
                        name: 'booking_date',
                        renderCell: (row: Booking) => new Date(row.booking_date).toISOString().split('T')[0]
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
                    { label: 'Payment Type', name: 'payment_type' },
                    {
                        label: 'Total Price',
                        name: 'total_price',
                        renderCell: (row: Booking) => `Rs ${Number(row.total_price).toFixed(2)}`,
                    },
                    {
                      label: 'Agreed Amount',
                      name: 'agreed_amount',
                      renderCell: (row: Booking) => `Rs ${Number(row.agreed_amount).toFixed(2)}`,
                    },
                    {
                        label: 'Actions',
                        name: 'actions',
                        renderCell: row => (
                            <div className="flex items-center space-x-3">
                                <Link
                                    href={route('bookings.show', row.id)}
                                    className="text-blue-600 hover:text-blue-800"
                                    title="View Details"
                                >
                                    <Eye size={18} />
                                </Link>
                                <Link
                                    href={route('bookings.edit', row.id)}
                                    className={`text-indigo-600 hover:text-indigo-800
                                        ${row.status === 'confirmed' ? 'cursor-not-allowed text-indigo-300 hover:text-gray-00 opacity-90' : ''}`}
                                    title="Edit"
                                >
                                    <Pencil size={18} />
                                </Link>
                                <a
                                    href={route('bookings.application-form', row.id)} // Backend route to generate and serve the PDF
                                    className="text-green-600 hover:text-green-800"
                                    title="Download Application Form"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Download size={18} />
                                </a>
                                <a
                                    href={route('bookings.customer-summary', row.id)}
                                    className={`text-gray-400 hover:text-gray-500"
                                        ${row.status === 'confirmed' ? 'cursor-not-allowed text-indigo-300 hover:text-gray-00 opacity-90' : ''}`}
                                    title="Customer Summary"
                                >
                                    <Download size={18} />
                                </a>
                                <button
                                    onClick={() => handleDelete(row.id)}
                                    disabled={row.status === 'confirmed'}
                                    className={`text-red-600 hover:text-red-800 title="Delete"
                                        ${row.status === 'confirmed' ? 'opacity-50 cursor-not-allowed text-gray-400 hover:text-gray-400' : ''}`}
                                >
                                    <Trash2 size={18} />
                                </button>
                                <Link
                                    href={route('bookings.transfer', row.id)}
                                    className={`text-gray-400 hover:text-gray-500"
                                        ${row.status === 'confirmed' ? 'cursor-not-allowed text-indigo-300 hover:text-gray-00 opacity-90' : ''}`}
                                    title="Transfer Booking"
                                >
                                    <ArrowLeftRight size={18} />
                                </Link>
                            </div>
                        )
                    }
                ]}
                rows={bookings.data}
            />
            <Pagination links={bookings.links} />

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
    <MainLayout title="Bookings" children={page} />
);

export default Index;
