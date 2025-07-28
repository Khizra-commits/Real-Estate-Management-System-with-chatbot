import { Link, useForm, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import SelectInput from '@/Components/Form/SelectInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import { useEffect, useState } from 'react';
import { toWords } from 'number-to-words';

interface Account {
  id: number;
  name: string;
  type: string; // e.g., 'cash', 'bank', 'general'
}

interface Props {
  projects: any[];
  accounts: Account[];
  banks: any[];
}

const Create = () => {
    const { accounts, banks, projects } = usePage<Props>().props;

    const { data, setData, errors, post, processing } = useForm({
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


    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('vouchers.store'));
    };

    return (
        <div>
            <div>
                <h1 className="mb-6 text-xl font-bold">
                  <Link
                      href={route('vouchers')}
                      className="text-[#0082BE] hover:text-[#0076A8]"
                  >
                      Vouchers
                  </Link>
                  <span className="font-medium text-indigo-600"> /</span> Create
                </h1>
            </div>

            <div className="max-w-4xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
                <form onSubmit={submit}>
                    <div className="grid gap-2 p-6 lg:grid-cols-3">

                      {/* Pojects dropdown */}
                      <FieldGroup
                        label="Project *"
                        name="project_id"
                        error={errors.project_id}
                      >
                        <SelectInput
                          name="project_id"
                          value={data.project_id}
                          onChange={e => setData('project_id', e.target.value)}
                          error={errors.project_id}
                          required
                          options={[
                            { value: '', label: 'Select Project' },
                            ...projects.map(project => ({
                              value: project.id,
                              label: project.name
                            }))
                          ]}
                        />
                      </FieldGroup>

                      {/* Voucher Type Dropdown */}
                      <FieldGroup
                        label="Voucher Type *"
                        name="voucher_type"
                        error={errors.voucher_type}
                      >
                        <SelectInput
                          name="voucher_type"
                          value={data.voucher_type}
                          onChange={e => setData('voucher_type', e.target.value)}
                          error={errors.voucher_type}
                          required
                          options={[
                            { value: '', label: 'Select Voucher Type' },
                            { value: 'crv', label: 'CRV' },
                            { value: 'cpv', label: 'CPV' },
                            { value: 'jv', label: 'JV' },
                            { value: 'brv', label: 'BRV' },
                            { value: 'bpv', label: 'BPV' },
                          ]}
                        />
                      </FieldGroup>

                      {/* Amount */}
                      <FieldGroup
                        label="Amount *"
                        name="amount"
                        error={errors.amount}
                      >
                        <TextInput
                          name="amount"
                          type="number"
                          value={data.amount}
                          onChange={e => setData('amount', e.target.value)}
                          error={errors.amount}
                          required
                          placeholder="Enter Amount"
                        />
                      </FieldGroup>

                      {/* Payment Mode */}
                      <FieldGroup
                        label="Payment Mode *"
                        name="payment_mode"
                        error={errors.payment_mode}
                      >
                        <SelectInput
                          name="payment_mode"
                          value={data.payment_mode}
                          onChange={e => setData('payment_mode', e.target.value)}
                          error={errors.payment_mode}
                          required
                          options={[
                            { value: '', label: 'Select Payment Mode' },
                            { value: 'cash', label: 'Cash' },
                            { value: 'cash_deposit', label: 'Cash Deposit' },
                            { value: 'cheque', label: 'Cheque' },
                            { value: 'pay_order', label: 'Pay Order' },
                            { value: 'online', label: 'Online' },
                            { value: 'adjustment', label: 'Adjustment' }
                          ]}
                        />
                      </FieldGroup>

                      {/* Bank, Instrument #, Instrument Date */}
                      {data.payment_mode !== 'cash' && data.payment_mode !== 'adjustment' && (
                        <>
                          <FieldGroup
                            label="Bank *"
                            name="bank_id"
                            error={errors.bank_id}
                          >
                            <SelectInput
                              name="bank_id"
                              value={data.bank_id}
                              onChange={e => setData('bank_id', e.target.value)}
                              error={errors.bank_id}
                              required
                              options={[
                                { value: '', label: 'Select Bank' },
                                ...banks.map(bank => ({
                                  value: bank.id,
                                  label: bank.name
                                }))
                              ]}
                            />
                          </FieldGroup>

                          <FieldGroup
                            label="Instrument # *"
                            name="instrument_number"
                            error={errors.instrument_number}
                          >
                            <input
                              type="text"
                              name="instrument_number"
                              className="border border-gray-300 rounded-md p-2 w-full"
                              value={data.instrument_number}
                              onChange={e => setData('instrument_number', e.target.value)}
                              required
                            />
                          </FieldGroup>

                          <FieldGroup
                            label="Instrument Date *"
                            name="instrument_date"
                            error={errors.instrument_date}
                          >
                            <input
                              type="date"
                              name="instrument_date"
                              className="border border-gray-300 rounded-md p-2 w-full"
                              value={data.instrument_date}
                              onChange={e => setData('instrument_date', e.target.value)}
                              required
                            />
                          </FieldGroup>
                        </>
                      )}

                      {/* Debit Account */}
                      <FieldGroup
                        label="Debit Account *"
                        name="debit_account_id"
                        error={errors.debit_account_id}
                      >
                        <SelectInput
                          name="debit_account_id"
                          value={data.debit_account_id}
                          onChange={e => setData('debit_account_id', e.target.value)}
                          error={errors.debit_account_id}
                          required
                          options={[
                            { value: '', label: 'Select Debit Account' },
                            ...filteredDebitAccounts.map(account => ({
                              value: account.id,
                              label: `${account.code} ${account.name}`
                            }))
                          ]}
                        />
                      </FieldGroup>

                      {/* Credit Account */}
                      <FieldGroup
                        label="Credit Account *"
                        name="credit_account_id"
                        error={errors.credit_account_id}
                      >
                        <SelectInput
                          name="credit_account_id"
                          value={data.credit_account_id}
                          onChange={e => setData('credit_account_id', e.target.value)}
                          error={errors.credit_account_id}
                          required
                          options={[
                            { value: '', label: 'Select Credit Account' },
                            ...filteredCreditAccounts.map(account => ({
                              value: account.id,
                              label: `${account.code} ${account.name}`
                            }))
                          ]}
                        />
                      </FieldGroup>
                    </div>

                    <div className="flex items-center justify-end px-6 py-2 bg-gray-50 border-t border-gray-200">
                        <LoadingButton
                            loading={processing}
                            type="submit"
                            className="btn-indigo"
                        >
                            Create Voucher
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
