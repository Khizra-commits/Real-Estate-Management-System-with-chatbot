import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import InventoryTable from '@/Components/Table/InventoryTable';
import { Trash2, Pencil, CheckCircle, XCircle, Eye } from 'lucide-react';

interface Inventory {
  id: string;
  block: { id: number; name: string };
  plot_category: { id: number; name: string };
  project: { id: number; name: string };
  plot_number: string;
  street_number: string;
  size: number;
  marla_quantity?: string | number;
  dimension: string;
  unit: string;
  price: number;
  total_price: number;
  status: boolean;
}

interface ProjectWithBlocks {
  id: number;
  name: string;
  blocks: { id: number; name: string }[];
}

interface IndexProps {
  project_inventory: Inventory[];
  projects: ProjectWithBlocks[];
}

const Index = ({ project_inventory, projects }: IndexProps) => {
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [selectedBlockId, setSelectedBlockId] = useState<number | null>(null);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this plot permanently?')) {
      router.delete(route('plot_inventory.delete', { id }));
    }
  };

  const filteredInventory = project_inventory.filter((inventory) => {
    const matchProject = selectedProjectId ? inventory.project?.id === selectedProjectId : true;
    const matchBlock = selectedBlockId ? inventory.block?.id === selectedBlockId : true;
    return matchProject && matchBlock;
  });

  const columns = [
    {
      label: 'Project',
      name: 'project',
      renderCell: (row: Inventory) => <>{row.project?.name ?? 'N/A'}</>,
    },
    {
      label: 'Block',
      name: 'block',
      renderCell: (row: Inventory) => <>{row.block_type_name + ' ' + (row.block?.name ?? 'N/A')}</>,
    },
    {
      label: 'Category',
      name: 'plot_category',
      renderCell: (row: Inventory) => <>{row.plot_category?.name ?? 'N/A'}</>,
    },
    {
      label: 'Plot/Apartment#',
      name: 'plot_number',
      renderCell: (row: Inventory) => <>{row.plot_number}</>,
    },
    {
      label: 'Street#',
      name: 'street_number',
      renderCell: (row: Inventory) => <>{row.street_number}</>,
    },
    {
      label: 'Size',
      name: 'size',
      renderCell: (row: Inventory) =>
        row.unit === 'marla'
          ? `${row.marla_quantity ?? 'N/A'} marla`
          : `${row.size} ${row.unit}`,
    },
    {
      label: 'Dimension',
      name: 'dimension',
      renderCell: (row: Inventory) => <>{row.dimension ?? 'N/A'}</>,
    },
    {
      label: 'Price',
      name: 'price',
      renderCell: (row: Inventory) =>
        row.price ? `Rs- ${row.price.toLocaleString()} ${row.unit}` : 'N/A',
    },
    {
      label: 'Total Price',
      name: 'total_price',
      renderCell: (row: Inventory) =>
        row.total_price ? `Rs- ${row.total_price.toLocaleString()}` : 'N/A',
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
          <Link href={route('plot_inventory.view', { id: row.id })} className="text-blue-500 hover:text-blue-700">
            <Eye size={16} />
          </Link>
          <Link href={route('plot_inventory.update', { id: row.id })} className="text-gray-700 hover:text-gray-900">
            <Pencil size={16} />
          </Link>
          <button onClick={() => handleDelete(row.id)} className="text-red-700 hover:text-gray-900">
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <h1 className="mb-6 text-xl font-bold">Inventory</h1>

      <div className="flex gap-4 items-center mb-6">
        {/* Project Dropdown */}
        <select
          value={selectedProjectId ?? ''}
          onChange={(e) => {
            const projectId = parseInt(e.target.value);
            setSelectedProjectId(projectId);
            setSelectedBlockId(null); // reset block on project change
          }}
          className="w-52 px-4 py-2 border shadow-sm border-gray-100 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-300 bg-white text-gray-500"
        >
          <option value="">Select Project</option>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>

        {/* Block Dropdown */}
        <select
          value={selectedBlockId ?? ''}
          onChange={(e) => setSelectedBlockId(parseInt(e.target.value))}
          disabled={!selectedProjectId}
          className="w-52 px-4 py-2 border shadow-sm border-gray-100 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-300 bg-white text-gray-500"
        >
          <option value="">Select Block</option>
          {selectedProjectId &&
            projects
              .find((p) => p.id === selectedProjectId)
              ?.blocks.map((block) => (
                <option key={block.id} value={block.id}>
                  {block.name}
                </option>
              ))}
        </select>
      </div>

      <InventoryTable columns={columns} rows={filteredInventory} />
    </div>
  );
};

Index.layout = (page: React.ReactNode) => <MainLayout title="Inventory">{page}</MainLayout>;

export default Index;
