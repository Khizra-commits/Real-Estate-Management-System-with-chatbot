import { Link, usePage, router, useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import Pagination from '@/Components/Pagination/Pagination';
import { PaginatedData, User } from '@/types';
import Table from '@/Components/Table/Table';
import DateRangeFilter from '@/Components/FilterBar/DateRangeFilter';

const Booking = () => {
  const { bookingReport, filters: initialFilters } = usePage().props as {
    bookingReport: PaginatedData<User>;
    filters: { from?: string; to?: string };
  };
  const links = bookingReport?.meta?.links ?? [];

  const { data: filterData, setData, get, reset } = useForm({
    from: initialFilters?.from || '',
    to: initialFilters?.to || '',
  });

  const reportRows: User[] = bookingReport?.data ?? [];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    get(route('booking-report'), {
      preserveScroll: true,
      preserveState: true,
    });
  };

  const handleReset = () => {
    reset();
    get(route('booking-report'), {
      preserveScroll: true,
      preserveState: false,
    });
  };

 return (
    <div>
      <h1 className="mb-5 text-xl font-bold">Bookings Report</h1>
      <DateRangeFilter data={filterData} setData={setData} onSubmit={submit} onReset={handleReset} />

      <Table
             columns={[
                //sr., date,project, plot#, block, size, discount, agreed, recieved, balance
                { label: 'Sr.', name: 'sr', renderCell: row => row.id },
                { label: 'Date', name: 'date', renderCell: row => row.created_at },
                { label: 'Project', name: 'project', renderCell: row => row.plot.project.name },
                { label: 'Article #', name: 'plotNo', renderCell: row => row.plot?.plot_number },
                { label: 'Block', name: 'block', renderCell: row => row.block_type + ' ' + row.plot.block?.name },
                { label: 'Size', name: 'size', renderCell: row => row.plot.size },
                { label: 'Discount', name: 'discount', renderCell: row => row.discount },
                { label: 'Agreed Amount', name: 'agreed', renderCell: row => row.agreed_amount },
                { label: 'Received', name: 'received', renderCell: row => row.total_paid },
                { label: 'Balance', name: 'balance', renderCell: row => row.balance },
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
Booking.layout = (page: React.ReactNode) => (
  <MainLayout title="Users" children={page} />
);

export default Booking;
