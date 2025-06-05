import React, { useState, useEffect } from 'react';
import { Link, useForm, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import Installments from './Installments';

interface Account {
  id: number;
  name: string;
  type: string; // e.g., 'cash', 'bank', 'general'
}

interface Props {
  installment: any;
  paymentPlan: any;
  booking: any;
  customer: any;
  plot: any;
  projectName: string;
  blockName: string;
  accounts: Account[];
  banks: any[];
}

const Payment = () => {
  const { installment, paymentPlan, booking, customer, plot, projectName,blockName, accounts, banks } = usePage<Props>().props;

  const { data, setData, post, processing } = useForm({
    payment_mode: '',
    bank_id: '',
    instrument_number: '',
    instrument_date: '',
    debit_account_id: '',
    credit_account_id: '',
  });

  const [filteredDebitAccounts, setFilteredDebitAccounts] = useState<Account[]>([]);
  const [filteredCreditAccounts, setFilteredCreditAccounts] = useState<Account[]>([]);

  // Filter accounts based on payment mode
  useEffect(() => {
    let debitAccounts: Account[] = [];
    let creditAccounts: Account[] = [];

    if (data.payment_mode === 'cash') {
      debitAccounts = accounts.filter((account) => account.type === 'cash');
      creditAccounts = accounts.filter((account) => account.type !== 'cash');
    } else if (data.payment_mode === 'adjustment') {
      debitAccounts = accounts;
      creditAccounts = accounts;
    } else if (data.payment_mode) {
      debitAccounts = accounts.filter((account) => account.type === 'bank');
      creditAccounts = accounts.filter((account) => account.type !== 'bank');
    }

    setFilteredDebitAccounts(debitAccounts);
    setFilteredCreditAccounts(creditAccounts);
  }, [data.payment_mode, accounts]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post(route('installments.pay', { installment: installment.id }), {
    });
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
            <span className="font-medium text-indigo-600"> /</span>
          </Link>
          <Link
            href={route('payment-plans.installments', { payment_plan: paymentPlan.id })}
            className="text-[#00648E] hover:text-[#0076A8]"
          >
            Installments
          </Link>
          <span className="font-medium text-indigo-600"> /</span> Payments
        </h1>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <div className="grid grid-cols-1 gap-4 mb-3">
            <h2 className="text-lg font-semibold">Booking Details</h2>
            <div className="mb-4">
              <p>Registry: <i className="text-gray-600">{booking.registry}</i></p>
              <p>Project Name: <i className="text-gray-600">{projectName}</i></p>
              <p>Customer: <i className="text-gray-600">{customer.name}</i></p><br></br>
              <p>Booking Details:
                <i className="text-gray-600"> Plot #{plot.plot_number}, Street #{plot.street_number}, Block: {blockName}, Size: {plot.size}{plot.unit}</i>
              </p><br></br>
              <p>Installment Amount: <u className="text-gray-600">{installment.amount}</u></p>
            </div>
          </div>
          <h2 className="text-lg font-semibold mb-4">Payment Details</h2>
          <label className="block text-sm font-medium text-gray-700">  Payment Mode <span className="text-red-500">*</span></label>
          <select
            className="border border-gray-300 rounded-md p-2 w-1/2"
            value={data.payment_mode}
            onChange={(e) => setData('payment_mode', e.target.value)}
            required
          >
            <option value="">Select Payment Mode</option>
            <option value="cash">Cash</option>
            <option value="cash_deposit">Cash Deposit</option>
            <option value="cheque">Cheque</option>
            <option value="pay_order">Pay Order</option>
            <option value="online">Online</option>
            <option value="adjustment">Adjustment</option>
          </select>

          {data.payment_mode !== 'cash' && data.payment_mode !== 'adjustment' && (
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Bank <span className="text-red-500">*</span></label>
                <select
                  className="border border-gray-300 rounded-md p-2 w-full"
                  value={data.bank_id}
                  onChange={(e) => setData('bank_id', e.target.value)}
                  required
                >
                  <option value="">Select Bank</option>
                  {banks.map((bank) => (
                    <option key={bank.id} value={bank.id}>
                      {bank.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Instrument # <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  className="border border-gray-300 rounded-md p-2 w-full"
                  value={data.instrument_number}
                  onChange={(e) => setData('instrument_number', e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Instrument Date <span className="text-red-500">*</span></label>
                <input
                  type="date"
                  className="border border-gray-300 rounded-md p-2 w-full"
                  value={data.instrument_date}
                  onChange={(e) => setData('instrument_date', e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Debit Account <span className="text-red-500">*</span></label>
              <select
                className="border border-gray-300 rounded-md p-2 w-full"
                value={data.debit_account_id}
                onChange={(e) => setData('debit_account_id', e.target.value)}
                required
              >
                <option value="">Select Debit Account</option>
                {filteredDebitAccounts.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.code} {account.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Credit Account <span className="text-red-500">*</span></label>
              <select
                className="border border-gray-300 rounded-md p-2 w-full"
                value={data.credit_account_id}
                onChange={(e) => setData('credit_account_id', e.target.value)}
                required
              >
                <option value="">Select Credit Account</option>
                {filteredCreditAccounts.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.code} {account.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

        </div>
        <div className="flex justify-end mt-6">
          <button
            type="submit"
            disabled={processing}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
          >
            Pay
          </button>
          <Link
            href={route('payment-plans')}
            className="ml-4 px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

Payment.layout = (page: React.ReactNode) => (
  <MainLayout title="Payment" children={page} />
);

export default Payment;
