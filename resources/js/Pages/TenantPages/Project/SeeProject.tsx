import { Link, router, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import { useState } from 'react';
import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog'; // Make sure this exists

interface Project {
    id: number;
    name: string;
}

interface Props {
    project: Project;
    [key: string]: any;
}

const SeeProject = () => {
    const { project } = usePage<Props>().props;

    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

    const handleDelete = () => {
        router.delete(route('project.delete', { id: project.id }), {
            preserveScroll: true,
            onSuccess: () => {
                setDeleteDialogOpen(false);
            },
            onError: (errors) => {
                console.error(errors);
            }
        });
    };

    return (
        <div>
            <h1 className="mb-6 text-2xl font-bold">
                <Link href={route('project.list')} className="text-indigo-600 hover:text-indigo-800">
                    Projects
                </Link>
                <span className="font-medium text-indigo-600"> /</span> {project.name}
            </h1>

            <div className="max-w-3xl mx-auto bg-white rounded-lg shadow overflow-hidden border border-gray-200">
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Project Name</label>
                        <div className="mt-1 text-gray-900 font-medium">{project.name}</div>
                    </div>
                </div>

                <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <Link href={route('project.list')} className="text-indigo-600 hover:text-indigo-800">
                        Back to Projects
                    </Link>

                    <div className="flex space-x-4">
                        <Link
                            href={route('show.update.project', { id: project.id })}
                            className="inline-flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-indigo-700"
                        >
                            Edit Project
                        </Link>

                        <button
                            onClick={() => setDeleteDialogOpen(true)}
                            className="inline-flex items-center px-4 py-2 bg-red-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-red-700"
                        >
                            Delete Project
                        </button>
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Dialog */}
            <ConfirmationDialog
                isOpen={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
                onConfirm={handleDelete}
                title="Delete Project"
                message="Are you sure you want to delete this project? This action cannot be undone."
                confirmText="Delete"
                type="danger"
            />
        </div>
    );
};

SeeProject.layout = (page: React.ReactNode) => <MainLayout title="Project Details">{page}</MainLayout>;

export default SeeProject;
