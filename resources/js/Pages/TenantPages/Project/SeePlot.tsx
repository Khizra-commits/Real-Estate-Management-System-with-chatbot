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
}

interface PlotCategory {
  id: number;
  name: string;
}

interface Plot {
  id: number;
  street_number: string;
  plot_number: string;
  reg_number: string;
  project_id: number;
  block_id: number;
  plot_category_id: number;
  size: string;
  marla_quantity?: string;
  dimension: string;
  price: string;
  total_price: string;
  unit: string;
}

interface PageProps {
  singlePlot: Plot;
  projects: Project[];
  blocks: Block[];
  plot_categories: PlotCategory[];
  [key: string]: any;
}

const SeePlot = () => {
  const { singlePlot, projects, blocks, plot_categories } = usePage<PageProps>().props;
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const project = projects.find((p) => p.id === singlePlot.project_id);
  const block = blocks.find((b) => b.id === singlePlot.block_id);
  const category = plot_categories.find((c) => c.id === singlePlot.plot_category_id);

  const sizeDisplay =
    singlePlot.unit === 'marla'
      ? `${singlePlot.marla_quantity ?? 'N/A'} marla`
      : `${singlePlot.size} ${singlePlot.unit}`;

  const priceFormatted = `Rs- ${Number(singlePlot.price).toLocaleString()} ${singlePlot.unit}`;
  const totalPriceFormatted = `Rs- ${Number(singlePlot.total_price).toLocaleString()}`;

  const handleDelete = () => {
    router.delete(route('delete.plot', { id: singlePlot.id }), {
      preserveScroll: true,
      onSuccess: () => setDeleteDialogOpen(false),
      onError: (errors) => console.error(errors),
    });
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">
        <Link href={route('plot.list')} className="text-indigo-600 hover:text-indigo-800">
          Plots
        </Link>
        <span className="font-medium text-indigo-600"> /</span> {singlePlot.plot_number}
      </h1>

      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow overflow-hidden border border-gray-200">
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { label: 'Project Name', value: project?.name },
            { label: 'Block Name', value: block?.name },
            { label: 'Category', value: category?.name },
            { label: 'Size', value: sizeDisplay },
            { label: 'Dimension', value: singlePlot.dimension },
            { label: 'Price', value: priceFormatted },
            { label: 'Total Price', value: totalPriceFormatted },
            { label: 'Street Number', value: singlePlot.street_number },
            { label: 'Plot Number', value: singlePlot.plot_number },
            { label: 'Registration Number', value: singlePlot.reg_number },
          ].map((item) => (
            <div key={item.label}>
              <label className="block text-sm font-semibold text-gray-700">{item.label}</label>
              <div className="mt-1 text-gray-900">{item.value}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
          <Link href={route('plot.list')} className="text-indigo-600 hover:text-indigo-800">
            Back to Plots
          </Link>

          <div className="flex space-x-4">
            <Link
              href={route('show.update.plot', { id: singlePlot.id })}
              className="inline-flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-indigo-700"
            >
              Update Plot
            </Link>

            <button
              onClick={() => setDeleteDialogOpen(true)}
              className="inline-flex items-center px-4 py-2 bg-red-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-red-700"
            >
              Delete Plot
            </button>
          </div>
        </div>
      </div>

      <ConfirmationDialog
        isOpen={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDelete}
        title="Delete Plot"
        message="Are you sure you want to delete this plot? This action cannot be undone."
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

SeePlot.layout = (page: React.ReactNode) => <MainLayout title="Plot Details">{page}</MainLayout>;

export default SeePlot;
