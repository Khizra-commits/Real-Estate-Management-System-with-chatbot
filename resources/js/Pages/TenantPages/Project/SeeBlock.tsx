import { Link, router, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import { useState } from 'react';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';

interface Project {
    id: number;
    name: string;
}

interface Block {
    id: number;
    name: string;
    project_id: number;
    created_at: string;
    updated_at: string;
    project: Project;
    block_type: {
      id: number;
      name: string;
    };
}

interface Props {
    block: Block;
    [key: string]: any;
}

const SeeBlock = () => {
    const { block } = usePage<Props>().props;
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

    const handleDelete = () => {
        router.delete(route('delete.block', { id: block.id }), {
            preserveScroll: true,
            onSuccess: () => {
                setDeleteDialogOpen(false);
            },
            onError: (errors) => {
                console.error(errors);
            }
        });
    };
    console.log(block.project.name)

    return (
        <div>
            <h1 className="mb-6 text-2xl font-bold">
                <Link href={route('block.list')} className="text-indigo-600 hover:text-indigo-800">
                    Blocks
                </Link>
                <span className="font-medium text-indigo-600"> /</span> {block.name}
            </h1>

            <div className="max-w-3xl mx-auto bg-white rounded-lg shadow overflow-hidden border border-gray-200">
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Block Name</label>
                        <div className="mt-1 text-gray-900 font-medium">{block.name}</div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Project Name</label>
                        <div className="mt-1 text-gray-900 font-medium">{block.project.name}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Block Type</label>
                      <div className="mt-1 text-gray-900 font-medium">{block.block_type.name ?? 'N/A'}</div>
                    </div>
                </div>

                <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <Link href={route('block.list')} className="text-indigo-600 hover:text-indigo-800">
                        Back to Blocks
                    </Link>

                    <div className="flex space-x-4">
                        <Link
                            href={route('show.update.block', { id: block.id })}
                            className="inline-flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-indigo-700"
                        >
                            Update Block
                        </Link>

                        <button
                            onClick={() => setDeleteDialogOpen(true)}
                            className="inline-flex items-center px-4 py-2 bg-red-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-red-700"
                        >
                            Delete Block
                        </button>
                    </div>
                </div>
            </div>

            <ConfirmationDialog
                isOpen={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
                onConfirm={handleDelete}
                title="Delete Block"
                message="Are you sure you want to delete this block? This action cannot be undone."
                confirmText="Delete"
                type="danger"
            />
        </div>
    );
};

SeeBlock.layout = (page: React.ReactNode) => <MainLayout title="Block Details">{page}</MainLayout>;

export default SeeBlock;
