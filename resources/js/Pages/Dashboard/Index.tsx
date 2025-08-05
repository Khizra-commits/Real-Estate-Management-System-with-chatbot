import { Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { Map, PlusCircle, Users } from 'lucide-react';

function DashboardPage() {
  return (
    <div className="p-4 md:p-8">
      {/* Welcome Section */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-[#0082BE]">Welcome, Landlord 👋</h1>
        <p className="text-gray-600 mt-2">
          Manage your tenants with ease.
        </p>
      </div>
{/* Illustrative Banner */}
<div className="mb-10 bg-blue-50 p-6 rounded-xl shadow-md flex flex-col md:flex-row items-center justify-between">
  <div>
    <h2 className="text-xl font-semibold text-gray-700">Add your tenants and manage them seamlessly!</h2>
    <p className="text-sm text-gray-500 mt-2">
      You can keep track of your tenants and everything from one place.
    </p>
    <Link
      href={route('tenants.create')}
      className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[#0082BE] text-white rounded-md hover:bg-blue-700 transition"
    >
      <PlusCircle size={18} /> Add Tenant
    </Link>
  </div>

  {/* 🆕 Right-side image + Manage button */}
<div className="flex flex-col items-center mt-6">
  <Link
    href={route('tenants')}
    className="flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-md hover:shadow-lg border border-gray-200 hover:bg-blue-50 transition"
  >
    <Users size={36} className="text-[#0082BE]" />
  </Link>
  <span className="mt-2 text-sm text-gray-600">Manage Tenants</span>
</div>

</div>

    </div>
  );
}

DashboardPage.layout = (page: React.ReactNode) => (
  <MainLayout title="Dashboard">{page}</MainLayout>
);

export default DashboardPage;
