import { usePage, useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import Table from '@/Components/Table/Table';
import DateRangeFilter from '@/Components/FilterBar/DateRangeFilter';
import { PaginatedData, User } from '@/types';

const Inventory = () => {
  const { inventoryReport, filters: initialFilters } = usePage().props as {
    inventoryReport: PaginatedData<User>;
    filters: { from?: string; to?: string };
  };

  // ✅ get rows from paginator.data
  const reportRows: User[] = inventoryReport.data ?? [];

  const { data: filterData, setData, get, reset } = useForm({
    from: initialFilters?.from || '',
    to: initialFilters?.to || '',
  });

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
      <DateRangeFilter
        data={filterData}
        setData={setData}
        onSubmit={submit}
        onReset={handleReset}
      />

      <Table
        columns={[
          { label: 'Sr.', name: 'sr', renderCell: row => row.id },
          { label: 'Project', name: 'project', renderCell: row => row.project.name },
          { label: 'Article #', name: 'plotNo', renderCell: row => row.plot_number },
          { label: 'Block', name: 'block', renderCell: row => row.block_type + ' ' + row.block?.name },
          { label: 'Size', name: 'size', renderCell: row => row.size },
          { label: 'Rate', name: 'rate', renderCell: row => row.total_price },
          {
            label: 'Status',
            name: 'status',
            renderCell: row => (
              <span
                className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                  row.status ?'bg-red-100 text-red-700':'bg-green-100 text-green-700'
                }`}
              >
                {row.status ? 'Sold' : 'Available'}
              </span>
            )
          }
        ]}
        rows={reportRows}
        pagination={inventoryReport}
      />
    </div>
  );
};

Inventory.layout = (page: React.ReactNode) => (
  <MainLayout title="Inventory Report" children={page} />
);

export default Inventory;
