import { Link, useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import Table from '@/Components/Table/Table';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import { useState } from 'react';
import { Download } from 'lucide-react';
interface PaymentPlan {
    id: number;
    booking: {
        registry: string;
        customer: {
            name: string;
        };
    };
    installments: Array<{
        id: number;
        installment_number: number;
        amount: number;
        due_date: string;
        status: string;
        paid_date: string | null;
    }>;
}
interface Props {
    payment_plan: PaymentPlan;
    [key: string]: any;
}
const Installments = ({ payment_plan }: Props) => {
    const { post,get, processing } = useForm();
    const [payDialog, setPayDialog] = useState<{
        isOpen: boolean;
        installmentId: number | null;
    }>({
        isOpen: false,
        installmentId: null
    });
    const handlePay = (installmentId: number) => {
        setPayDialog({
            isOpen: true,
            installmentId
        });
    };
    const confirmPay = () => {
        if (payDialog.installmentId) {
            post(route('installments.pay', payDialog.installmentId));
        }
    };
    return (
        <div>
            <div>
                <h1 className="mb-6 text-2xl font-bold">
                    <Link
                        href={route('payment-plans')}
                        className="text-[#00648E] hover:text-[#0076A8]"
                    >
                        Payment Plans
                    </Link>
                    <span className="font-medium text-indigo-600"> /</span> Installments
                </h1>
            </div>
            <div className="mb-6">
                <h2 className="text-lg font-semibold">Payment Plan Details</h2>
                {payment_plan?.booking ? (
                    <>
                        <p>Booking: {payment_plan.booking.registry}</p>
                        <p>Customer: {payment_plan.booking.customer.name}</p>
                    </>
                ) : (
                    <p>Loading booking details...</p>
                )}
            </div>
            <Table
                columns={[
                    {
                        label: 'Installment #',
                        name: 'installment_number',
                        renderCell: row => row.installment_number === 1
                            ? `${row.installment_number} (Down Payment)`
                            : `${row.installment_number}`
                    },
                    {
                        label: 'Amount',
                        name: 'amount',
                        renderCell: row => `Rs ${Number(row.amount).toFixed(2)}`
                    },
                    {
                        label: 'Due Date',
                        name: 'due_date',
                        renderCell: row => new Date(row.due_date).toLocaleDateString()
                    },
                    {
                        label: 'Status',
                        name: 'status',
                        renderCell: row => (
                            <span className={`px-2 py-1 rounded-full text-xs ${
                                row.status === 'Paid' ? 'bg-green-100 text-green-800' :
                                row.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                row.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                'bg-gray-100 text-gray-800'
                            }`}>
                                {row.status}
                            </span>
                        )
                    },
                    {
                        label: 'Paid Date',
                        name: 'paid_date',
                        renderCell: row => {
                            if (row.paid_date) {
                                return new Date(row.paid_date).toLocaleDateString();
                            }
                            return '-';
                        }
                    },
                    {
                      label: 'Actions',
                      name: 'actions',
                      renderCell: row => (
                          <div className="flex items-center space-x-3">
                                <button
                                    onClick={() => get(route('installments.pay.view', { installment: row.id }))}
                                    disabled={processing || row.status.toLowerCase() === 'paid'} // Disable if status is "Paid"
                                    className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50"
                                >
                                    Pay
                                </button>
                              <a
                                  href={route('installments.invoice-or-receipt', { installment: row.id, type: row.status.toLowerCase() === 'paid' ? 'receipt' : 'invoice' })}
                                  className="ml-2 text-blue-600 hover:text-blue-800"
                                  title={row.status.toLowerCase() === 'paid' ? 'Show Receipt' : 'Show Invoice'} // Normalize status
                                  target="_blank"
                                  rel="noopener noreferrer"
                              >
                                  <Download size={18} />
                              </a>
                          </div>
                      )
                  }
                ]}
                rows={payment_plan?.installments || []}
            />
            {/* Pay Confirmation Dialog */}
            <ConfirmationDialog
                isOpen={payDialog.isOpen}
                onClose={() => setPayDialog(prev => ({ ...prev, isOpen: false }))}
                onConfirm={confirmPay}
                title="Pay Installment"
                message="Are you sure you want to mark this installment as paid? This action cannot be undone."
                confirmText="Pay"
                type="warning"
            />
        </div>
    );
};
Installments.layout = (page: React.ReactNode) => (
    <MainLayout title="Payment Plan Installments" children={page} />
);
export default Installments;
