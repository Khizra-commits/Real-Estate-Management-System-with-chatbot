import { Link, usePage, router, useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import Pagination from '@/Components/Pagination/Pagination';
import { PaginatedData, User } from '@/types';
import Table from '@/Components/Table/Table';
import DateRangeFilter from '@/Components/FilterBar/DateRangeFilter';

const Collection = () => {
  const { collectionReport, filters: initialFilters } = usePage().props as {
    collectionReport: PaginatedData<User>;
    filters: { from?: string; to?: string };
  };
  const links = collectionReport?.meta?.links ?? [];

  const { data: filterData, setData, get, reset } = useForm({
    from: initialFilters?.from || '',
    to: initialFilters?.to || '',
  });

  const reportRows: User[] = collectionReport ?? [];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    get(route('collection-report'), {
      preserveScroll: true,
      preserveState: true,
    });
  };

  const handleReset = () => {
    reset();
    get(route('collection-report'), {
      preserveScroll: true,
      preserveState: false,
    });
  };

 return (
    <div>
      <h1 className="mb-5 text-xl font-bold">Collection Report</h1>
      <DateRangeFilter data={filterData} setData={setData} onSubmit={submit} onReset={handleReset} />

      <Table
             columns={[
                { label: 'Receipt #', name: 'sr', renderCell: row => `RCPT-000${row.sr}` },
                { label: 'Customer', name: 'customer', renderCell: row => row.customer },
                { label: 'Booking Detail', name: 'booking_detail', renderCell: row => row.booking_detail },
                { label: 'Date', name: 'date', renderCell: row => row.date },
                { label: 'Ch#', name: 'ch', renderCell: row => row.ch },
                {label: 'Drawn On', name: 'drawnOn', renderCell: row => row.drawnOn },
                { label: 'Amount', name: 'amount', renderCell: row => row.amount },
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
Collection.layout = (page: React.ReactNode) => (
  <MainLayout title="Users" children={page} />
);

export default Collection;
