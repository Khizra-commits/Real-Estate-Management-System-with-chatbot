import { Link, usePage, router, useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import Pagination from '@/Components/Pagination/Pagination';
import { PaginatedData, User } from '@/types';
import Table from '@/Components/Table/Table';
import DateRangeFilter from '@/Components/FilterBar/DateRangeFilter';

interface TrialBalanceRow {
  nature: string;
  head_name: string;
  account_name: string;
  // opening_balance: number;
  debit: number;
  credit: number;
  closing_balance: number;
}

const TrialBalance = () => {
  const { trialBalance, filters: initialFilters } = usePage<{
      trialBalance: PaginatedData<User>;
      filters: { from?: string; to?: string };
    }>().props;

  // const data = trialBalance?.data ?? [];
  const links = trialBalance?.meta?.links ?? [];

  const { data: filterData, setData, get, reset } = useForm({
      from: initialFilters?.from || '',
      to: initialFilters?.to || '',
    });
  const reportRows: User[] = trialBalance?.data ?? [];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    get(route('trial-balance-report'), {
      preserveScroll: true,
      preserveState: true,
    });
  };
 const handleReset = () => {
    reset();
    get(route('trial-balance-report'), {
      preserveScroll: true,
      preserveState: false,
    });
  };
  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Trial Balance Report</h1>
      <DateRangeFilter data={filterData} setData={setData} onSubmit={submit} onReset={handleReset} />

      <Table
       columns={[
          { label: 'Nature', name: 'nature', renderCell: row => row.nature },
          {
            label: 'Account',
            name: 'account_name',
            renderCell: row => row.code + '-' + row.account_name
          },
          // {
          //   label: 'Opening Credit',
          //   name: 'opening_credit',
          //   renderCell: row => row.opening_balance < 0 ? Math.abs(row.opening_balance).toFixed(2) : '0.00'
          // },
          {
            label: 'Debit',
            name: 'debit',
            renderCell: row => row.debit
          },
          {
            label: 'Credit',
            name: 'credit',
            renderCell: row => row.credit
          },
          {
            label: 'Closing Balance',
            name: 'closing',
            renderCell: row =>row.closing_balance
          },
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
TrialBalance.layout = (page: React.ReactNode) => (
  <MainLayout title="Users" children={page} />
);

export default TrialBalance;
