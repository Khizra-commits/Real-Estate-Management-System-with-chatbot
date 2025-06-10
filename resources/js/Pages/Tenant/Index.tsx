import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import Table from '@/Components/Table/Table';
import { Pencil, Trash2 } from 'lucide-react';

interface Tenant {
  id: string;
  name: string;
  domains: { id: number; domain: string }[];
  modules: { id: number; name: string }[];
}

interface Column {
  label: string;
  name: string;
  renderCell?: (row: Tenant) => React.ReactNode;
}

interface IndexProps {
  tenants: Tenant[];
}

const Index = ({ tenants }: IndexProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter tenants based on search query
  const filteredTenants = tenants.filter((tenant) =>
    tenant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tenant.domains.some((domain) =>
      domain.domain.toLowerCase().includes(searchQuery.toLowerCase())
    ) ||
    tenant.modules.some((module) =>
      module.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  // Handle delete action
  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this tenant permanently?')) {
      console.log(id);
      router.delete(`/tenants/${id}`);
    }
  };

  const columns: Column[] = [
    {
      label: 'Name',
      name: 'name',
      renderCell: (row: Tenant) => <>{row.name}</>,
    },
    {
      label: 'Domain',
      name: 'domains',
      renderCell: (row: Tenant) => (
        <div>
          {row.domains.map((domain, index) => (
            <span key={domain.id}>
              <a
                href={`http://${domain.domain}/tenant/login`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-800"
              >
                {domain.domain}
              </a>
              {index < row.domains.length - 1 && ', '}
            </span>
          ))}
        </div>
      ),
    },
    {
      label: 'Modules',
      name: 'modules',
      renderCell: (row: Tenant) => (
        <div>
          {row.modules.map((module) => module.name).join(', ')}
        </div>
      ),
    },
    {
      label: 'Actions',
      name: 'actions',
      renderCell: (row: Tenant) => (
        <div className="flex items-center space-x-3">
          <Link
            href={route('tenants.edit', row.id)}
            className="text-indigo-600 hover:text-indigo-800"
            title="Edit"
          >
            <Pencil size={18} />
          </Link>
          <button
            onClick={() => handleDelete(row.id)}
            className="text-red-600 hover:text-red-800"
            title="Delete"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ),
    },
  ];

  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const toggleDropdown = (id: string) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Tenants</h1>
      <div className="flex items-center justify-between mb-6">
        <div className="flex-1 flex">
          <input
            type="text"
            placeholder="Search tenants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-64 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <Link
          className="btn-indigo focus:outline-none"
          href={route('tenants.create')}
        >
          <span>Create</span>
          <span className="hidden md:inline"> Tenant</span>
        </Link>
      </div>

      <Table columns={columns} rows={filteredTenants} />
    </div>
  );
};

Index.layout = (page: React.ReactNode) => <MainLayout title="Tenants">{page}</MainLayout>;

export default Index;
