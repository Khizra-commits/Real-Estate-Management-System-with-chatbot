import { Link, usePage, router, useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import Pagination from '@/Components/Pagination/Pagination';
import { PaginatedData, User } from '@/types';
import Table from '@/Components/Table/Table';
import DateRangeFilter from '@/Components/FilterBar/DateRangeFilter';

const Accounts = () => {
  const { accountsReport, filters: initialFilters } = usePage().props as {
    accountsReport: PaginatedData<User>;
    filters: { from?: string; to?: string };
  };
  const links = accountsReport?.meta?.links ?? [];

  const { data: filterData, setData, get, reset } = useForm({
    from: initialFilters?.from || '',
    to: initialFilters?.to || '',
  });

  const reportRows: User[] = accountsReport?.data ?? [];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    get(route('accounts-report'), {
      preserveScroll: true,
      preserveState: true,
    });
  };

  const handleReset = () => {
    reset();
    get(route('accounts-report'), {
      preserveScroll: true,
      preserveState: false,
    });
  };

 return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Accounts Report</h1>
      <DateRangeFilter data={filterData} setData={setData} onSubmit={submit} onReset={handleReset} />

      <Table
             columns={[
                { label: 'Nature', name: 'nature', renderCell: row => row.nature },
                { label: 'Account No.', name: 'accountNo', renderCell: row => row.accountNo },
                { label: 'Account Name', name: 'accountName', renderCell: row => row.accountName },
                { label: 'Voucher No.', name: 'voucherNo', renderCell: row => row.voucherNo },
                { label: 'Narration', name: 'narration', renderCell: row => row.paymentType },
                { label: 'Opening Balance (Db.)', name: 'openingBalanceDb', renderCell: row => row.openingBalanceDb },
                { label: 'Opening Balance (Cr.)', name: 'openingBalanceCr', renderCell: row => row.openingBalanceCr },
                { label: 'Debit', name: 'debit', renderCell: row => row.debit },
                { label: 'Credit', name: 'credit', renderCell: row => row.credit },
                { label: 'Balance', name: 'balance', renderCell: row => row.balance },
                { label: 'Mode', name: 'mode', renderCell: row => row.mode },
                { label: 'Instrument/Cheque No.', name: 'instrumentChequeNo', renderCell: row => row.instrumentChequeNo },
                { label: 'Drawn On', name: 'drawnOn', renderCell: row => row.drawnOn },
                { label: 'Status', name: 'status', renderCell: row => row.transactionStatus }
             ]}
            rows={reportRows}
          />
          <Pagination links={links} />
    </div>
  );
};

/**
 * Persistent Layout (Inertia.js)
 *
 * [Learn more](https://inertiajs.com/pages#persistent-layouts)
 */
Accounts.layout = (page: React.ReactNode) => (
  <MainLayout title="Users" children={page} />
);

export default Accounts;
