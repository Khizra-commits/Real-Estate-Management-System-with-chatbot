import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import InventoryTable from '@/Components/Table/InventoryTable';
import { Trash2, MoreVertical, Pencil, CheckCircle, XCircle, Eye } from 'lucide-react';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';

interface Inventory {
  id: string;
  block: { id: number; name: string };
  plot_category: { id: number; name: string };
  project: { id: number; name: string };
  plot_number: string;
  street_number: string;
  size: number;
  dimension: string;
  unit: string;
  price: number;
  total_price: number;
  status: boolean;
}

interface IndexProps {
  project_inventory: Inventory[];
}

interface LayoutProps extends React.FC<IndexProps> {
  layout?: (page: React.ReactNode) => JSX.Element;
}

const Index: LayoutProps = ({ project_inventory }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this plot permanently?')) {
      router.delete(route('plot_inventory.delete', { id }));
    }
  };

  const toggleDropdown = (id: string) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  const filteredInventory = project_inventory.filter((inventory) =>
    inventory.block?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inventory.project?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inventory.plot_category?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inventory.plot_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inventory.street_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inventory.size?.toString().includes(searchQuery) ||
    inventory.dimension?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inventory.price?.toString().includes(searchQuery) ||
    inventory.status?.toString().toLowerCase().includes(searchQuery.toLowerCase())
  );

  const columns = [
    {
      label: 'Project',
      name: 'project',
      renderCell: (row: Inventory) => <>{row.project?.name ?? 'N/A'}</>,
    },
    {
      label: 'Block',
      name: 'block',
      renderCell: (row: Inventory) => <>{row.block?.name ?? 'N/A'}</>,
    },
    {
      label: 'Category',
      name: 'plot_category',
      renderCell: (row: Inventory) => <>{row.plot_category?.name ?? 'N/A'}</>,
    },
    {
      label: 'Plot#',
      name: 'plot_number',
      renderCell: (row: Inventory) => <>{row.plot_number}</>,
    },
    {
      label: 'Street#',
      name: 'street_number',
      renderCell: (row: Inventory) => <>{row.street_number}</>,
    },
    {
      label: `Size (${project_inventory[0]?.unit ?? 'sq ft'})`,
      name: 'size',
      renderCell: (row: Inventory) => <>{row.size ? `${row.size}` : 'N/A'}</>,
    },
    {
      label: `Dimension (${project_inventory[0]?.unit ?? 'sq ft'})`,
      name: 'dimension',
      renderCell: (row: Inventory) => <>{row.dimension ? `${row.dimension}` : 'N/A'}</>,
    },
    {
      label: `Price (${project_inventory[0]?.unit ?? 'sq ft'})`,
      name: 'price',
      renderCell: (row: Inventory) => <>{row.price ? `Rs- ${row.price}` : 'N/A'}</>,
    },
    {
      label: `Total Price (${project_inventory[0]?.unit ?? 'sq ft'})`,
      name: 'total_price',
      renderCell: (row: Inventory) => <>{row.total_price ? `Rs- ${row.total_price}` : 'N/A'}</>,
    },
    {
      label: 'Status',
      name: 'status',
      renderCell: (row: Inventory) => (
        <div className="flex items-center">
          {row.status ? (
            <XCircle className="text-red-500" size={16} />
          ) : (
            <CheckCircle className="text-green-500" size={16} />
          )}
          <span className="ml-2">{row.status ? 'Sold' : 'Available'}</span>
        </div>
      ),
    },
    {
      label: 'Actions',
      name: 'actions',
      renderCell: (row: Inventory) => (
        <div className="flex space-x-4">
          <Link
            href={route('plot_inventory.view', { id: row.id })}
            className="text-blue-500 hover:text-blue-700"
          >
            <Eye size={16} />
          </Link>
          <Link
            href={route('plot_inventory.update', { id: row.id })}
            className="text-gray-700 hover:text-gray-900"
          >
            <Pencil size={16} />
          </Link>
          <button
            onClick={() => handleDelete(row.id)}
            className="text-red-700 hover:text-gray-900"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Inventory</h1>
      <div className="flex items-center justify-between mb-6">
        {/* Search on the left */}
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search Inventory..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-64 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-200 text-sm"
          />
        </div>

        <LinkButton href={route('create.project')} className="ml-4">
          Create Project
        </LinkButton>
      </div>
{/*
      <div className="flex items-center justify-between mb-6">
        <Link
          className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          href={route('create.project')}
        >
          <span>Create Project</span>
        </Link>

        <div className="flex-1 flex justify-end">
          <input
            type="text"
            placeholder="Search Inventory..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-64 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div> */}

      <InventoryTable columns={columns} rows={filteredInventory} />
    </div>
  );
};

Index.layout = (page: React.ReactNode) => (
  <MainLayout title="Inventory">{page}</MainLayout>
);

export default Index;
