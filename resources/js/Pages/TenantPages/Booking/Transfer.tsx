import { Link, usePage, useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import { useEffect, useState } from 'react';
import LoadingButton from '@/Components/Button/LoadingButton';
import FieldGroup from '@/Components/Form/FieldGroup';
import TextInput from '@/Components/Form/TextInput';
import { Plus } from 'lucide-react';
import axios from 'axios';
import { toWords } from 'number-to-words';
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

const Transfer = () => {
    const { booking, totalPaid, deduction } = usePage<Props>().props;

    const { data, setData, post, processing } = useForm({
        transfer_date: '',
        deduction_amount: deduction,
        remarks: '',
    });

    const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
    const [cnic, setCnic] = useState('');
    const [customer, setCustomer] = useState<{ id: number; name: string } | null>(null);

    const validateCNIC = (value: string) => {
          const cnicRegex = /^\d{5}-\d{7}-\d{1}$/;
          return cnicRegex.test(value);
        };

        const formatCNIC = (value: string) => {
          const cleaned = value.replace(/\D/g, '');
          if (cleaned.length <= 5) return cleaned;
          if (cleaned.length <= 12) return `${cleaned.slice(0, 5)}-${cleaned.slice(5)}`;
          return `${cleaned.slice(0, 5)}-${cleaned.slice(5, 12)}-${cleaned.slice(12, 13)}`;
        };

        useEffect(() => {
          const timeout = setTimeout(() => {
            if (cnic.length >= 5) {
              axios.get(route('users.search'), { params: { cnic } })
                .then(response => {
                  const fetchedCustomer = response.data.user;
                  setCustomer(fetchedCustomer);
                  if (fetchedCustomer) {
                    setData('customer_id', fetchedCustomer.id.toString());
                  } else {
                    setData('customer_id', '');
                  }
                });
            }
          }, 500);

          return () => clearTimeout(timeout);
        }, [cnic]);

    const handleSubmit = () => {
      post(route('bookings.transfer.submit', booking.id));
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
                    <span className="font-medium text-[#0082BE]"> /</span> Transfer {booking.registry}
                </h1>
            </div>

            <div className="max-w-3xl p-6 bg-white rounded shadow border border-gray-200 mx-auto">
                <h2 className="mb-4 text-sm font-semibold text-gray-800 border-b pb-2">Transfer Booking</h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                    <div className='flex items-center'>
                        <label className="block text-xs font-medium text-gray-700">Reg No.</label>
                        <div className="ml-2 text-xs text-gray-900">{booking.registry}</div>
                    </div>
                    <div className="col-span-1 flex items-center">
                        <label className="block text-xs font-medium text-gray-700">Current Owner:</label>
                        <div className="ml-2 text-xs mt-1 text-gray-900">{booking.customer.name}</div>
                    </div>
                    <div className='flex items-center'>
                        <label className="block text-xs font-medium text-gray-700">File No.</label>
                        <div className="ml-2 text-xs text-gray-900">{booking.file_number ?? '-'}</div>
                    </div>
                    <div className='flex items-center'>
                      <label className="block text-xs font-medium text-gray-700">Booking Date:</label>
                      <div className="ml-2 text-xs text-gray-900">{booking.booking_date}</div>
                    </div>

                    <FieldGroup label="CNIC *" name="cnic">
                          <input
                            type="text"
                            name="cnic"
                            value={cnic}
                            onChange={(e) => {
                              const formatted = formatCNIC(e.target.value);
                              setCnic(formatted);
                            }}
                            className="input-class ml-2 text-xs"
                            placeholder="XXXXX-XXXXXXX-X"
                            required
                            maxLength={15}
                          />
                          {cnic && !validateCNIC(cnic) && (
                            <p className="text-red-500 text-sm mt-1">
                              Please enter a valid CNIC number (XXXXX-XXXXXXX-X)
                            </p>
                          )}
                    </FieldGroup>
                    <FieldGroup label="New Owner *" name="customer_name">
                        <div className="flex items-center gap-2">
                          <TextInput
                            name="customer_name"
                            value={customer?.name || ''}
                            disabled
                            className="bg-gray-100 ml-2 text-xs text-gray-700 flex-1"
                            required
                          />

                          <Link
                            href={route('customers.create')}
                            className="text-white bg-[#00648E] hover:bg-[#005377] rounded-full p-2 transition"
                            title="Add New Customer"
                          >
                            <Plus size={18} />
                          </Link>
                        </div>
                    </FieldGroup>
                    <FieldGroup
                        label="Transfer Fee *"
                        name="transfer_fee"
                    >
                        <TextInput
                            name="transfer_fee"
                            type="number"
                            value={data.transfer_fee}
                            onChange={e => setData('transfer_fee', Number(e.target.value))}
                            required
                        />
                        <span className="text-xs text-gray-500 italic">
                          ({toWords(Number(data.transfer_fee || 0)).toUpperCase()} RUPEES ONLY)
                        </span>
                    </FieldGroup>

                    <div className="lg:col-span-2">
                        <label className="block text-xs font-medium text-gray-700">Remarks</label>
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

                <div className="flex justify-end mt-0">
                    <LoadingButton
                        type="button"
                        className="text-sm bg-red-600 text-white hover:bg-red-700"
                        onClick={() => setConfirmDialogOpen(true)}
                        loading={processing}
                    >
                        Transfer Booking
                    </LoadingButton>
                </div>
            </div>

            <ConfirmationDialog
                isOpen={confirmDialogOpen}
                onClose={() => setConfirmDialogOpen(false)}
                onConfirm={handleSubmit}
                title="Transfer Booking"
                message="Are you sure you want to Transfer this booking? This action cannot be undone."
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
Transfer.layout = (page: React.ReactNode) => (
    <MainLayout title="View Booking" children={page} />
);

export default Transfer;
