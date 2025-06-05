import { Link, usePage, useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import { useState } from 'react';

interface Plot {
    id: number;
    name: string;
}

interface Customer {
    id: number;
    name: string;
}

interface PaymentPlan {
    id: number;
    down_payment: number;
    installments: number;
    installment_amount: number;
    payment_frequency: string;
    due_date: string;
    status: string;
}

interface PaymentInstallment {
    id: number;
    installment_number: number;
    amount: number;
    due_date: string;
    status: string;
    paid_date: string | null;
    remarks: string | null;
}

interface Booking {
    id: number;
    registry: string;
    booking_date: string;
    status: string;
    total_price: number;
    payment_type: string;
    remarks: string | null;
    plot: Plot;
    customer: Customer;
    payment_plan: PaymentPlan | null;
    payment_plan_installments: PaymentInstallment[];
}

interface Props {
    booking: Booking;
    [key: string]: any; // Add index signature to satisfy PageProps
}

const Show = () => {
    const { booking } = usePage<Props>().props;
    const { post, processing } = useForm();

    // Add state for confirmation dialogs
    const [markAsPaidDialog, setMarkAsPaidDialog] = useState(false);
    const [payInstallmentDialog, setPayInstallmentDialog] = useState<{
        isOpen: boolean;
        installmentId: number | null;
    }>({
        isOpen: false,
        installmentId: null
    });

    const handleMarkAsPaid = () => {
        setMarkAsPaidDialog(true);
    };

    const confirmMarkAsPaid = () => {
        post(route('bookings.mark-as-paid', booking.id));
    };

    const handlePayInstallment = (installmentId: number) => {
        setPayInstallmentDialog({
            isOpen: true,
            installmentId
        });
    };

    const confirmPayInstallment = () => {
        if (payInstallmentDialog.installmentId) {
            post(route('payment-plans.pay-installment', payInstallmentDialog.installmentId));
        }
    };

    return (
        <div>
            <div>
                <h1 className="mb-6 text-2xl font-bold">
                    <Link
                        href={route('bookings')}
                        className="text-[#00648E] hover:text-[#0076A8]"
                    >
                        Bookings
                    </Link>
                    <span className="font-medium text-indigo-600"> /</span> View {booking.registry}
                </h1>
            </div>

            <div className="max-w-5xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
                <div className="grid gap-6 p-6 lg:grid-cols-3">

                <div className="col-span-3">
                        <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Plot Information</h2>
                    </div>

                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700">Plot #</label>
                        <div className="mt-1 text-gray-900">{booking.plot.plot_number}</div>
                    </div>

                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700">Plot Price</label>
                        <div className="ml-2 font-medium">Rs {Number(booking.plot.total_price).toFixed(2)}</div>
                    </div>

                    <div className="col-span-3">
                        <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Booking Information</h2>
                    </div>

                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700">Registry</label>
                        <div className="mt-1 text-gray-900">{booking.registry}</div>
                    </div>

                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700">Total Price</label>
                        <div className="ml-2 font-medium">Rs {Number(booking.total_price).toFixed(2)}</div>
                    </div>

                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700">Discount</label>
                        <div className="mt-1 text-gray-900">{booking.discount}</div>
                    </div>

                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700">Agreed Amount</label>
                        <div className="mt-1 text-gray-900">{booking.agreed_amount}</div>
                    </div>

                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700">Booking Date</label>
                        <div className="mt-1 text-gray-900">{booking.created_at}</div>
                    </div>

                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700">Status</label>
                        <div className="mt-1">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                                booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                'bg-gray-100 text-gray-800'
                            }`}>
                                {booking.status}
                            </span>
                        </div>
                    </div>

                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700">Payment Type</label>
                        <div className="mt-1 text-gray-900">{booking.payment_type}</div>
                    </div>

                    <div className="col-span-3">
                        <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Customer Information</h2>
                    </div>

                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700">Customer Name</label>
                        <div className="mt-1 text-gray-900">{booking.customer.name}</div>
                    </div>

                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700">Customer Cnic</label>
                        <div className="mt-1 text-gray-900">{booking.customer.details.cnic}</div>
                    </div>

                    {booking.remarks && (
                        <div className="col-span-3">
                            <label className="mb-4 text-sm font-medium text-gray-700">Remarks</label>
                            <div className="mt-1 text-gray-900 whitespace-pre-wrap">{booking.remarks}</div>
                        </div>
                    )}

                    <div className="col-span-3">
                        <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Commissions</h2>
                    </div>
                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700">Dealer Commission</label>
                        <div className="mt-1 text-gray-900">{booking.dealer_commission}</div>
                    </div>

                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700">Sales Person Commission</label>
                        <div className="mt-1 text-gray-900">{booking.sales_person_commission}</div>
                    </div>

                </div>



                <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <Link
                        href={route('bookings')}
                        className="text-indigo-600 hover:text-indigo-800"
                    >
                        Back to Bookings
                    </Link>
                    {booking.payment_type === 'installments' ? (
                        booking.payment_plan ? (
                            <a
                                href={route('payment-plans.installments', booking.payment_plan.id)}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            >
                                Show Installment Plan
                            </a>
                        ) : (
                            <Link
                                href={route('payment-plans.create')}
                                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                            >
                                Create Installment Plan
                            </Link>
                        )
                    ) : (
                        booking.status === 'pending' && (
                            <button
                                onClick={handleMarkAsPaid}
                                disabled={processing}
                                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50"
                            >
                                Mark as Paid
                            </button>
                        )
                    )}
                </div>
            </div>

            {/* Confirmation Dialogs */}
            <ConfirmationDialog
                isOpen={markAsPaidDialog}
                onClose={() => setMarkAsPaidDialog(false)}
                onConfirm={confirmMarkAsPaid}
                title="Mark Booking as Paid"
                message="Are you sure you want to mark this booking as paid? This action cannot be undone."
                confirmText="Mark as Paid"
                type="warning"
            />

            <ConfirmationDialog
                isOpen={payInstallmentDialog.isOpen}
                onClose={() => setPayInstallmentDialog(prev => ({ ...prev, isOpen: false }))}
                onConfirm={confirmPayInstallment}
                title="Pay Installment"
                message="Are you sure you want to mark this installment as paid? This action cannot be undone."
                confirmText="Pay"
                type="warning"
            />
        </div>
    );
};

/**
 * Persistent Layout (Inertia.js)
 *
 * [Learn more](https://inertiajs.com/pages#persistent-layouts)
 */
Show.layout = (page: React.ReactNode) => (
    <MainLayout title="View Booking" children={page} />
);

export default Show;
