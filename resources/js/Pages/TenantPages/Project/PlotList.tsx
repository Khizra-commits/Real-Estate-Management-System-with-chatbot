import { Link, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import InventoryTable from '@/Components/Table/InventoryTable';
import { useState } from 'react';
import ActionsDropdown from '@/Components/TenantComponents/Manu/ActionsDropdown';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import TextInput from '@/Components/Form/TextInput';

interface Plot {
  id: number;
  street_number: string;
  plot_number: string;
  reg_number: string;
  size: string;
  marla_quantity?: string | number;
  dimension: string;
  price: number;
  total_price: number;
  unit: string;
  status: boolean;
  project: {
    id: number;
    name: string;
  };
  block: {
    id: number;
    name: string;
  };
  plot_category: {
    id: number;
    name: string;
  };
}

interface PlotListProps {
  plots: Plot[];
  blockType?: string; // Optional prop for block type
}

const PlotList = ({ plots, blockType }: PlotListProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteDialog, setDeleteDialog] = useState<{
    isOpen: boolean;
    plotId: number | null;
  }>({
    isOpen: false,
    plotId: null,
  });

  const handleDelete = (plotId: number) => {
    setDeleteDialog({
      isOpen: true,
      plotId,
    });
  };

  const handleConfirmDelete = () => {
    if (deleteDialog.plotId !== null) {
      router.delete(route('delete.plot', { id: deleteDialog.plotId }), {
        onSuccess: () => setDeleteDialog({ isOpen: false, plotId: null }),
        onError: () => setDeleteDialog({ isOpen: false, plotId: null }),
      });
    }
  };

  const handleCloseDelete = () => {
    setDeleteDialog({ isOpen: false, plotId: null });
  };

  const filteredPlots = plots.filter(plot =>
    plot.plot_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
    plot.reg_number.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const columns = [
    {
      label: 'Plot/Apartment#',
      name: 'plot_number',
      renderCell: (row: Plot) => <span className="font-medium">{row.plot_number}</span>,
    },
    { label: 'Reg Number', name: 'reg_number', renderCell: (row: Plot) => row.reg_number },
    { label: 'Street', name: 'street_number', renderCell: (row: Plot) => row.street_number },
    { label: 'Project', name: 'project', renderCell: (row: Plot) => row.project?.name ?? 'N/A' },
    { label: 'Block', name: 'block', renderCell: (row: Plot) => row.block_type_name + ' ' + (row.block?.name ?? 'N/A') },
    { label: 'Category', name: 'plot_category', renderCell: (row: Plot) => row.plot_category?.name ?? 'N/A' },
    {
      label: 'Size',
      name: 'size',
      renderCell: (row: Plot) =>
        row.unit === 'marla'
          ? `${row.marla_quantity ?? 'N/A'} marla`
          : `${row.size} ${row.unit}`,
    },
    { label: 'Dimension', name: 'dimension', renderCell: (row: Plot) => row.dimension },
    {
      label: 'Total Price',
      name: 'total_price',
      renderCell: (row: Plot) => `Rs ${Number(row.total_price).toLocaleString()}`,
    },
    {
      label: 'Actions',
      name: 'actions',
      renderCell: (row: Plot) => (
        <div className="flex space-x-4">
          <Link
            href={route('see.plot', { id: row.id })}
            className="text-blue-500 hover:text-blue-700"
          >
            <Eye size={16} />
          </Link>
          <Link
            href={route('show.update.plot', { id: row.id })}
            className="text-gray-500 hover:text-gray-700"
          >
            <Pencil size={16} />
          </Link>
          <button
            onClick={() => handleDelete(row.id)}
            className="text-red-500 hover:text-red-700"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <h1 className="mb-6 text-xl font-bold">Articles' Inventory</h1>

      <div className="flex items-center justify-between mb-6">
        <div className="relative flex bg-white rounded shadow">
          <TextInput
            name="search"
            placeholder="Search by Plot or Reg #..."
            autoComplete="off"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-0 placeholder:text-sm"
          />
        </div>

        <LinkButton href={route('create.plot')} className="ml-4">
          Create Article
        </LinkButton>
      </div>

      <InventoryTable columns={columns} rows={filteredPlots} />

      <ConfirmationDialog
        isOpen={deleteDialog.isOpen}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        title="Delete Plot"
        message="Are you sure you want to delete this plot? This action cannot be undone."
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

PlotList.layout = (page: React.ReactNode) => (
  <MainLayout title="Plot List">{page}</MainLayout>
);

export default PlotList;
