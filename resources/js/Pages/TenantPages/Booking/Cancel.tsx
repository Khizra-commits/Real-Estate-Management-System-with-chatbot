import { Link, usePage, useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import { useState } from 'react';
import LoadingButton from '@/Components/Button/LoadingButton';

interface Plot {
    id: number;
    name: string;
}

interface Customer {
    id: number;
    name: string;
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
}

interface Props {
    booking: Booking;
    totalPaid: number;
    deduction: number;
    agreedAmount: number;
}

const Cancel = () => {
    const { booking, totalPaid, deduction } = usePage<Props>().props;

    const { data, setData, post, processing } = useForm({
        cancel_date: '',
        deduction_amount: deduction,
        remarks: '',
    });

    const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);

    const handleSubmit = () => {
        post(route('bookings.cancel', booking.id));
    };

    return (
        <div>
            <div>
                <h1 className="mb-6 text-xl font-bold">
                    <Link
                        href={route('bookings')}
                        className="text-[#00648E] hover:text-[#0076A8]"
                    >
                        Bookings
                    </Link>
                    <span className="font-medium text-[#0082BE]"> /</span> Cancel {booking.registry}
                </h1>
            </div>

            <div className="max-w-3xl p-6 bg-white rounded shadow border border-gray-200 mx-auto">
                <h2 className="mb-4 text-sm font-semibold text-gray-800 border-b pb-2">Cancel Booking</h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className='flex items-center'>
                        <label className="block text-xs font-medium text-gray-700">Reg No.</label>
                        <div className="ml-2 text-xs text-gray-900">{booking.registry}</div>
                    </div>
                    <div className='flex items-center'>
                        <label className="block text-xs font-medium text-gray-700">File No.</label>
                        <div className="ml-2 text-xs text-gray-900">{booking.file_number ?? '-'}</div>
                    </div>
                    <div className='flex items-center'>
                        <label className="block text-xs font-medium text-gray-700">Agreed Amount:</label>
                        <div className="ml-2 text-xs text-gray-900">Rs {booking.agreed_amount}</div>
                    </div>
                    <div className='flex items-center'>
                        <label className="block text-xs font-medium text-gray-700">Received Amount:</label>
                        <div className="ml-2 text-xs text-gray-900">Rs {totalPaid.toFixed(2)}</div>
                    </div>
                    <div className='flex items-center'>
                        <label className="block text-xs font-medium text-gray-700">Deduction Amount (10%)</label>
                        <input
                            type="number"
                            className="ml-2 text-xs mt-1 block w-sm border-gray-300 rounded"
                            name="deduction_amount"
                            value={data.deduction_amount}
                            onChange={e => setData('deduction_amount', Number(e.target.value))}
                        />
                    </div>
                    <div className='flex items-center'>
                        <label className="block text-xs font-medium text-gray-700">Cancel Date:</label>
                        <input
                            type="date"
                            className="text-xs mt-1 block w-sm border-gray-300 rounded"
                            name="cancel_date"
                            value={data.cancel_date}
                            onChange={e => setData('cancel_date', e.target.value)}
                        />
                    </div>
                    <div className="flex items-center lg:col-span-2">
                        <label className="block text-xs font-medium text-gray-700">Remarks:</label>
                        <textarea
                            className="ml-2 text-xs mt-1 block w-full border-gray-300 rounded"
                            rows={2}
                            placeholder="Remarks"
                            name="remarks"
                            value={data.remarks}
                            onChange={e => setData('remarks', e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex justify-end mt-6">
                    <LoadingButton
                        type="button"
                        className="bg-red-600 text-white text-sm hover:bg-red-700"
                        onClick={() => setConfirmDialogOpen(true)}
                        loading={processing}
                    >
                        Cancel Booking
                    </LoadingButton>
                </div>
            </div>

            <ConfirmationDialog
                isOpen={confirmDialogOpen}
                onClose={() => setConfirmDialogOpen(false)}
                onConfirm={handleSubmit}
                title="Cancel Booking"
                message="Are you sure you want to cancel this booking? This action cannot be undone."
                confirmText="Confirm"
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
Cancel.layout = (page: React.ReactNode) => (
    <MainLayout title="View Booking" children={page} />
);

export default Cancel;
