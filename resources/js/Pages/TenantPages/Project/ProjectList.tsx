import { Link, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import InventoryTable from '@/Components/Table/InventoryTable';
import { useState } from 'react';
import ActionsDropdown from '@/Components/TenantComponents/Manu/ActionsDropdown';
import { Trash2, Pencil, Eye } from 'lucide-react';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';
import TextInput from '@/Components/Form/TextInput';

interface Project {
  id: number;
  name: string;
}

interface ProjectListProps {
  projects: Project[];
}

const ProjectList = ({ projects }: ProjectListProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteDialog, setDeleteDialog] = useState<{
    isOpen: boolean;
    projectId: number | null;
  }>({
    isOpen: false,
    projectId: null,
  });

  const handleDelete = (projectId: number) => {
    setDeleteDialog({
      isOpen: true,
      projectId,
    });
  };

  const handleConfirmDelete = () => {
    if (deleteDialog.projectId !== null) {
      router.delete(route('project.delete', { id: deleteDialog.projectId }), {
        onSuccess: () => {
          setDeleteDialog({ isOpen: false, projectId: null });
        },
      });
    }
  };

  const handleCloseDelete = () => {
    setDeleteDialog({ isOpen: false, projectId: null });
  };
  // Filter projects based on search query
  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase())
  );


  const columns = [
    // {
    //   label: 'ID',
    //   name: 'id',
    //   renderCell: (row: Project) => <span className="text-gray-500">{row.id}</span>,
    // },
    {
      label: 'Project Name',
      name: 'name',
      renderCell: (row: Project) => <span className="font-medium">{row.name}</span>,
    },
    {
      label: 'Actions',
      name: 'actions',
      renderCell: (row: Project) => (
        <div className="flex space-x-4">
          <Link
            href={route('see.project', { id: row.id })}
            className="text-blue-500 hover:text-blue-700"
          >
            <Eye size={16} />
          </Link>
          <Link
            href={route('show.update.project', { id: row.id })}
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
     <h1 className="mb-6 text-xl font-bold">Projects' Inventory</h1>
      <div className="flex items-center justify-between mb-6">
        {/* Search on the left */}
        <div className="relative flex bg-white rounded shadow">
          <TextInput
            name="search"
            placeholder="Search Projects..."
            autoComplete="off"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-0 placeholder:text-sm"
          />
        </div>

        <LinkButton href={route('create.project')} className="ml-4">
          Create Project
        </LinkButton>
      </div>

      <InventoryTable columns={columns} rows={filteredProjects} />

      <ConfirmationDialog
        isOpen={deleteDialog.isOpen}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        title="Delete Project"
        message="Are you sure you want to delete this project? This action cannot be undone."
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

ProjectList.layout = (page: React.ReactNode) => (
  <MainLayout title="Project List">{page}</MainLayout>
);

export default ProjectList;
