import { Link, router, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import FilterBar from '@/Components/FilterBar/FilterBar';
import Pagination from '@/Components/Pagination/Pagination';
import Table from '@/Components/Table/Table';
import { Eye, Pencil, Trash2, Plus, Download } from 'lucide-react';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';
import { useState } from 'react';

interface PaymentPlan {
    id: number;
    booking_id: number;
    down_payment: number;
    no_of_installments: number;
    installment_amount: number;
    payment_frequency: string;
    due_date: string;
    status: string;
    booking: {
        registry: string;
        customer: {
            name: string;
        };
    };
}

interface Props {
    payment_plans: {
        data: PaymentPlan[];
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
    const { payment_plans } = usePage<{ payment_plans: Props['payment_plans'] }>().props;
    console.log(payment_plans.data);
    const [deleteDialog, setDeleteDialog] = useState<{
        isOpen: boolean;
        paymentPlanId: number | null;
    }>({
        isOpen: false,
        paymentPlanId: null
    });

    const handleDelete = (paymentPlanId: number) => {
        setDeleteDialog({
            isOpen: true,
            paymentPlanId
        });
    };

    const handleConfirmDelete = () => {
        if (deleteDialog.paymentPlanId) {
            router.delete(route('payment-plans.destroy', deleteDialog.paymentPlanId));
        }
    };

    const handleCloseDelete = () => {
        setDeleteDialog(prev => ({ ...prev, isOpen: false }));
    };

    return (
        <div>
            <h1 className="mb-8 text-xl font-bold">Payment Plans</h1>
            <div className="flex items-center justify-between mb-6">
                <FilterBar />
                <LinkButton href={route('payment-plans.create')} className="ml-4">
                Create Payment Plan
                </LinkButton>
            </div>
            <Table
                columns={[
                    { label: 'Registry', name: 'booking.registry' },
                    { label: 'Customer', name: 'booking.customer.name' },
                    {
                        label: 'Down Payment',
                        name: 'down_payment',
                        renderCell: (row: PaymentPlan) => `Rs ${Number(row.down_payment).toFixed(2)}`
                    },
                    { label: 'Installments', name: 'no_of_installments' },
                    {
                        label: 'Installment Amount',
                        name: 'installment_amount',
                        renderCell: (row: PaymentPlan) => `Rs ${Number(row.installment_amount).toFixed(2)}`
                    },
                    { label: 'Payment Frequency', name: 'payment_frequency' },
                    {
                        label: 'Due Date',
                        name: 'due_date',
                        renderCell: (row: PaymentPlan) => new Date(row.due_date).toISOString().split('T')[0]
                    },
                    {
                        label: 'Status',
                        name: 'status',
                        renderCell: row => (
                            <span className={`px-2 py-1 rounded-full text-xs ${
                                row.status === 'active' ? 'bg-green-100 text-green-800' :
                                row.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                row.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                                'bg-red-100 text-red-800'
                            }`}>
                                {row.status}
                            </span>
                        )
                    },
                    {
                        label: 'Actions',
                        name: 'actions',
                        renderCell: row => (
                            <div className="flex items-center space-x-3">
                                <Link
                                    href={route('payment-plans.installments', row.id)}
                                    className="text-blue-600 hover:text-blue-800"
                                    title="Show Installments"
                                >
                                    <Eye size={18} />
                                </Link>

                                <a
                                    href={route('payment-plans.download', row.id)}
                                    className="text-blue-600 hover:text-blue-800"
                                    title="Show Payment Plan"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Download size={18} />
                                </a>

                                <button
                                    onClick={() => handleDelete(row.id)}
                                    disabled={row.status === 'active' || row.status === 'completed'}
                                    className={`text-red-600 hover:text-red-800 title="Delete"
                                        ${row.status === 'active' || row.status === 'completed' ? 'opacity-50 cursor-not-allowed text-gray-400 hover:text-gray-400' : ''}`}
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        )
                    }
                ]}
                rows={payment_plans.data}
                pagination={payment_plans}
            />

            <ConfirmationDialog
                isOpen={deleteDialog.isOpen}
                onClose={handleCloseDelete}
                onConfirm={handleConfirmDelete}
                title="Delete Payment Plan"
                message="Are you sure you want to delete this payment plan? This action cannot be undone."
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
    <MainLayout title="Payment Plans" children={page} />
);

export default Index;
