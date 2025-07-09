import { Link, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import InventoryTable from '@/Components/Table/InventoryTable';
import { useState } from 'react';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
import LinkButton from '@/Components/TenantComponents/Manu/LinkButton';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import TextInput from '@/Components/Form/TextInput';

interface Block {
  id: number;
  name: string;
  project_id: number;
  project: {
    id: number;
    name: string;
  };
  block_type: {
    id: number;
    name: string;
  };
}

interface BlockListProps {
  blocks: Block[];
}

const BlockList = ({ blocks }: BlockListProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteDialog, setDeleteDialog] = useState<{
    isOpen: boolean;
    blockId: number | null;
  }>({
    isOpen: false,
    blockId: null,
  });

  const handleDelete = (blockId: number) => {
    setDeleteDialog({
      isOpen: true,
      blockId,
    });
  };

  const handleConfirmDelete = () => {
    if (deleteDialog.blockId !== null) {
      router.delete(route('delete.block', { id: deleteDialog.blockId }), {
        onSuccess: () => {
          setDeleteDialog({ isOpen: false, blockId: null });
        },
        onError: () => {
          setDeleteDialog({ isOpen: false, blockId: null });
        },
      });
    }
  };

  const handleCloseDelete = () => {
    setDeleteDialog({ isOpen: false, blockId: null });
  };

  const filteredBlocks = blocks.filter(block =>
    block.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const columns = [
    {
      label: 'Name',
      name: 'name',
      renderCell: (row: Block) => <span className="font-medium">{row.name}</span>,
    },
    // {
    //   label: 'Project',
    //   name: 'project',
    //   renderCell: (row: Block) => row.project?.name ?? 'N/A',
    // },
    {
      label: 'Block Type',
      name: 'block_type',
      renderCell: (row: Block) => row.block_type?.name ?? 'N/A',
    },
    {
      label: 'Actions',
      name: 'actions',
      renderCell: (row: Block) => (
        <div className="flex space-x-4">
          <Link
            href={route('see.block', { id: row.id })}
            className="text-blue-500 hover:text-blue-700"
          >
            <Eye size={16} />
          </Link>
          <Link
            href={route('show.update.block', { id: row.id })}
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
      <h1 className="mb-6 text-xl font-bold">Blocks' Inventory</h1>
      <div className="flex items-center justify-between mb-6">
        {/* Search on the left */}
        <div className="relative flex bg-white rounded shadow">
          <TextInput
            name="search"
            placeholder="Search Blocks..."
            autoComplete="off"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-0 placeholder:text-sm"
          />
        </div>

        <LinkButton href={route('create.block')} className="ml-4">
          Create Block
        </LinkButton>
      </div>

      <InventoryTable columns={columns} rows={filteredBlocks} />

      <ConfirmationDialog
        isOpen={deleteDialog.isOpen}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        title="Delete Block"
        message="Are you sure you want to delete this block? This action cannot be undone."
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

BlockList.layout = (page: React.ReactNode) => (
  <MainLayout title="Block List">{page}</MainLayout>
);

export default BlockList;
