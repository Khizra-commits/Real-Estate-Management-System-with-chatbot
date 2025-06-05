import { Link, usePage, router, useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import { PaginatedData, User } from '@/types';
import DateRangeFilter from '@/Components/FilterBar/DateRangeFilter';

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
  const links = profitLoss?.meta?.links ?? [];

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
      <h1 className="mb-8 text-3xl font-bold">Profit Loss Report</h1>
      <DateRangeFilter data={filterData} setData={setData} onSubmit={submit} onReset={handleReset} />
      {/* Income Table */}
      <div className="mb-6 rounded-lg border bg-white shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-2">Income</h3>
        <table className="w-full border">
          <thead>
            <tr>
              <th className="border px-2 py-1 text-left">Account</th>
              <th className="border px-2 py-1 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {incomeRows.map(row => (
              <tr key={row.account_id}>
                <td className="border px-2 py-1">{row.account_name}</td>
                <td className="border px-2 py-1 text-right">{row.credit}</td>
              </tr>
            ))}
            <tr className="font-bold">
              <td className="border px-2 py-1">Total Income</td>
              <td className="border px-2 py-1 text-right">{totalIncome}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Expense Table */}
      <div className="mb-6 rounded-lg border bg-white shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-2">Expense</h3>
        <table className="w-full border">
          <thead>
            <tr>
              <th className="border px-2 py-1 text-left">Account</th>
              <th className="border px-2 py-1 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {expenseRows.map(row => (
              <tr key={row.account_id}>
                <td className="border px-2 py-1">{row.account_name}</td>
                <td className="border px-2 py-1 text-right">{row.debit}</td>
              </tr>
            ))}
            <tr className="font-bold">
              <td className="border px-2 py-1">Total Expense</td>
              <td className="border px-2 py-1 text-right">{totalExpense}</td>
            </tr>
          </tbody>
        </table>
      </div>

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
