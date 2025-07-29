import { Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { Map } from "lucide-react";

function DashboardPage() {
  return (
    <div>
      <h1 className="mb-1 text-xl font-bold"> Hey there!  👋</h1>
      <p className="mb-7 text-sm leading-normal">
       This is your landlord dashboard. Add your tenants here !!
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
        {/* Tenants Card */}
        <div className="rounded-xl border border-gray-200 bg-[#0082BE] p-2 shadow-sm hover:shadow-lg transition">
          <div className="flex items-center gap-4 mb-4">
            <div className="rounded-xl bg-gray-100 p-1"><Map className="w-6 h-6 text-gray-600" /></div>
            <span className="text-white text-sm">Tenants</span>
          </div>
          <div className="text-2xl font-bold text-sm text-white">#</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Persistent Layout (Inertia.js)
 *
 * [Learn more](https://inertiajs.com/pages#persistent-layouts)
 */
DashboardPage.layout = (page: React.ReactNode) => (
  <MainLayout title="Dashboard" children={page} />
);

export default DashboardPage;
