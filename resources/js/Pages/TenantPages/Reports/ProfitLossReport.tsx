import { Link, usePage, router, useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import { PaginatedData, User } from '@/types';
import DateRangeFilter from '@/Components/FilterBar/DateRangeFilter';
import Table from '@/Components/Table/Table';

interface profitLossRow {
  account_id: number;
  account_name: string;
  nature: 'Income' | 'Expense';
  debit: number;
  credit: number;
}

const profitLoss = () => {
  const { profitLoss, filters: initialFilters } = usePage<{
      profitLoss: PaginatedData<profitLossRow>;
      filters: { from?: string; to?: string; };
  }>().props;

   const { data: filterData, setData, get, reset } = useForm({
    from: initialFilters?.from || '',
    to: initialFilters?.to || '',
  });

  const reportRows: User[] = profitLoss?.data ?? [];
  const links = profitLoss?.links ?? [];

  const incomeRows = reportRows.filter(item => item.nature === 'Income');
  const expenseRows = reportRows.filter(item => item.nature === 'Expense');

  const totalExpense = expenseRows.reduce((sum, row) => sum + Number(row.debit || 0), 0);
  const totalIncome = incomeRows.reduce((sum, row) => sum + Number(row.credit || 0), 0);

  const profitOrLoss = totalIncome - totalExpense;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    get(route('profit-loss-report'), {
      preserveScroll: true,
      preserveState: true,
    });
  };
 const handleReset = () => {
    reset();
    get(route('profit-loss-report'), {
      preserveScroll: true,
      preserveState: false,
    });
  };
 return (
    <div>
      <h1 className="mb-5 text-xl font-bold">Profit Loss Report</h1>
      <DateRangeFilter data={filterData} setData={setData} onSubmit={submit} onReset={handleReset} />
      {/* Income Table */}
        <h3 className="text-lg font-semibold">Income</h3>
        <Table
          columns={[
            { label: 'Account', name: 'account_name', renderCell: row => row.account_name },
            { label: 'Amount', name: 'credit', renderCell: row => row.credit }
          ]}
          rows={incomeRows}
          pagination={{ links }}
        />

      {/* Expense Table */}
        <h3 className="text-lg font-semibold mt-5">Expense</h3>
        <Table
          columns={[
            { label: 'Account', name: 'account_name', renderCell: row => row.account_name },
            { label: 'Amount', name: 'debit', renderCell: row => row.debit }
          ]}
          rows={expenseRows}
          pagination={{ links }}
        />

      {/* Profit or Loss */}
      <div className="mt-4 text-xl font-bold">
        {profitOrLoss >= 0 ? (
          <span className="text-green-600">Net Profit: {profitOrLoss}</span>
        ) : (
          <span className="text-red-600">Net Loss: {Math.abs(profitOrLoss).toFixed(2)}</span>
        )}
      </div>
    </div>
  );
};

/**
 * Persistent Layout (Inertia.js)
 *
 * [Learn more](https://inertiajs.com/pages#persistent-layouts)
 */
profitLoss.layout = (page: React.ReactNode) => (
  <MainLayout title="Users" children={page} />
);

export default profitLoss;
