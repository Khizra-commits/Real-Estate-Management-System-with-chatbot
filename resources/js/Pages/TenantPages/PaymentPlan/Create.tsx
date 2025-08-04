import { Link, useForm, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import SelectInput from '@/Components/Form/SelectInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import { useEffect } from 'react';
import { toWords } from 'number-to-words';
interface Booking {
    id: number;
    registry: string;
    customer: {
        name: string;
    };
    agreed_amount: number;
}

interface Props {
    bookings: Booking[];
    [key: string]: any; // Add index signature to satisfy PageProps
}

const Create = () => {
    const { bookings } = usePage<Props>().props;

    const { data, setData, errors, post, processing } = useForm({
        booking_id: '',
        down_payment: '',
        installments: '',
        installment_amount: '',
        payment_frequency: '',
        due_date: '',
    });

    // fill down payment on booking select
    useEffect(() => {
        if (data.booking_id) {
            const selectedBooking = bookings.find(b => b.id.toString() === data.booking_id);
            if (selectedBooking) {
                const agreedAmount = Number(selectedBooking.agreed_amount);
                const downPayment = agreedAmount * 0.1; // 10%
                setData({
                    ...data,
                    down_payment: downPayment.toFixed(2),
                    installments: '',
                    installment_amount: '',
                });
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data.booking_id]);

    // fill installment amount when installments count changes
    useEffect(() => {
        if (data.booking_id && data.installments) {
            const selectedBooking = bookings.find(b => b.id.toString() === data.booking_id);
            if (selectedBooking) {
                const agreedAmount = Number(selectedBooking.agreed_amount);
                const downPayment = agreedAmount * 0.1;
                const remainingAmount = agreedAmount - downPayment;
                const installmentAmount = remainingAmount / Number(data.installments);

                setData({
                    ...data,
                    installment_amount: installmentAmount.toFixed(2),
                });
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data.installments]);


    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('payment-plans.store'));
    };

    return (
        <div>
            <div>
                <h1 className="mb-6 text-xl font-bold">
                  <Link
                      href={route('payment-plans')}
                      className="text-[#0082BE] hover:text-[#0076A8]"
                  >
                      Payments Plans
                  </Link>
                  <span className="font-medium text-[#0082BE]"> /</span> Create
                </h1>
            </div>

            <div className="max-w-4xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
                <form onSubmit={submit}>
                    <div className="grid gap-2 p-6 lg:grid-cols-3">
                        <FieldGroup
                            label="Booking *"
                            name="booking_id"
                            error={errors.booking_id}
                        >
                            <SelectInput
                                name="booking_id"
                                value={data.booking_id}
                                onChange={e => setData('booking_id', e.target.value)}
                                error={errors.booking_id}
                                required
                                options={[
                                    { value: '', label: 'Select a Booking' },
                                    ...bookings.map(booking => ({
                                        value: booking.id.toString(),
                                        label: `${booking.registry} - ${booking.customer.name} (Agreed Amount: Rs ${booking.agreed_amount})`
                                    }))
                                ]}
                            />
                        </FieldGroup>

                        <FieldGroup
                            label="Down Payment *"
                            name="down_payment"
                            error={errors.down_payment}
                        >
                            <TextInput
                                name="down_payment"
                                type="number"
                                value={data.down_payment}
                                onChange={e => setData('down_payment', e.target.value)}
                                error={errors.down_payment}
                                required
                                step="0.01"
                                min="0"
                            />
                            <span className="text-xs text-gray-500 italic">
                              ({toWords(Number(data.down_payment || 0)).toUpperCase()} RUPEES ONLY)
                            </span>
                        </FieldGroup>

                        <FieldGroup
                            label="Number of Installments *"
                            name="installments"
                            error={errors.installments}
                        >
                            <TextInput
                                name="installments"
                                type="number"
                                value={data.installments}
                                onChange={e => setData('installments', e.target.value)}
                                error={errors.installments}
                                required
                                min="1"
                            />
                        </FieldGroup>

                        <FieldGroup
                            label="Installment Amount *"
                            name="installment_amount"
                            error={errors.installment_amount}
                        >
                            <TextInput
                                name="installment_amount"
                                type="number"
                                value={data.installment_amount}
                                onChange={e => setData('installment_amount', e.target.value)}
                                error={errors.installment_amount}
                                required
                                step="0.01"
                                min="0"
                            />
                             <span className="text-xs text-gray-500 italic">
                              ({toWords(Number(data.installment_amount || 0)).toUpperCase()} RUPEES ONLY)
                            </span>
                        </FieldGroup>

                        <FieldGroup
                            label="Payment Frequency *"
                            name="payment_frequency"
                            error={errors.payment_frequency}
                        >
                            <SelectInput
                                name="payment_frequency"
                                value={data.payment_frequency}
                                onChange={e => setData('payment_frequency', e.target.value)}
                                error={errors.payment_frequency}
                                required
                                options={[
                                    { value: '', label: 'Select Payment Frequency' },
                                    { value: 'monthly', label: 'Monthly' },
                                    { value: 'quarterly', label: 'Quarterly' },
                                    { value: 'semi-annual', label: 'Semi-Annual' },
                                    { value: 'annual', label: 'Annual' }
                                ]}
                            />
                        </FieldGroup>

                        <FieldGroup
                            label="Due Date *"
                            name="due_date"
                            error={errors.due_date}
                        >
                            <TextInput
                                name="due_date"
                                type="date"
                                value={data.due_date}
                                onChange={e => setData('due_date', e.target.value)}
                                error={errors.due_date}
                                required
                            />
                        </FieldGroup>
                    </div>

                    <div className="flex items-center justify-end px-6 py-2 bg-gray-50 border-t border-gray-200">
                        <LoadingButton
                            loading={processing}
                            type="submit"
                            className="btn-[#0082BE]"
                        >
                            Create Payment Plan
                        </LoadingButton>
                    </div>
                </form>
            </div>
        </div>
    );
};

/**
 * Persistent Layout (Inertia.js)
 *
 * [Learn more](https://inertiajs.com/pages#persistent-layouts)
 */
Create.layout = (page: React.ReactNode) => (
    <MainLayout title="Create Payment Plan" children={page} />
);

export default Create;
