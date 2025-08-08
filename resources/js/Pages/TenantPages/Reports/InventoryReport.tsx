import { Link, usePage, router, useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import Pagination from '@/Components/Pagination/Pagination';
import { PaginatedData, User } from '@/types';
import Table from '@/Components/Table/Table';
import DateRangeFilter from '@/Components/FilterBar/DateRangeFilter';

const Inventory = () => {
  const { inventoryReport, filters: initialFilters } = usePage().props as {
    inventoryReport: PaginatedData<User>;
    filters: { from?: string; to?: string };
  };
  const links = inventoryReport?.meta?.links ?? [];

  const { data: filterData, setData, get, reset } = useForm({
    from: initialFilters?.from || '',
    to: initialFilters?.to || '',
  });

  const reportRows: User[] = inventoryReport ?? [];
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    get(route('inventory-report'), {
      preserveScroll: true,
      preserveState: true,
    });
  };

  const handleReset = () => {
    reset();
    get(route('inventory-report'), {
      preserveScroll: true,
      preserveState: false,
    });
  };

 return (
    <div>
      <h1 className="mb-5 text-xl font-bold">Inventory Report</h1>
      <DateRangeFilter data={filterData} setData={setData} onSubmit={submit} onReset={handleReset} />

      <Table
             columns={[
                { label: 'Sr.', name: 'sr', renderCell: row => row.id },
                { label: 'Project', name: 'project', renderCell: row => row.project.name },
                { label: 'Article #', name: 'plotNo', renderCell: row => row.plot_number },
                { label: 'Block', name: 'block', renderCell: row => row.block_type + ' ' + row.block?.name },
                { label: 'Size', name: 'size', renderCell: row => row.size },
                { label: 'Rate', name: 'rate', renderCell: row => row.total_price },
                { label: 'Status', name: 'status', renderCell: row => row.status ? 'Sold' : 'Available' },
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
Inventory.layout = (page: React.ReactNode) => (
  <MainLayout title="Users" children={page} />
);

export default Inventory;
