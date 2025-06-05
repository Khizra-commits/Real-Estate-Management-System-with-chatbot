import { Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { ArrowUpRight, ArrowDownRight, Users, CalendarCheck } from "lucide-react";

function DashboardPage() {
  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold"> Hey there!  👋</h1>
      <p className="mb-12 leading-normal">
       This is your landlord dashboard. Add your tenants here !!
      </p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {/* Projects Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="rounded-xl bg-gray-100 p-3">
              <Users className="w-6 h-6 text-gray-600" />
            </div>
            <span className="text-gray-500">Tenants</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-gray-900">3,782</div>
            <div className="flex items-center gap-1 px-2 py-1 text-sm font-medium text-green-700 bg-green-100 rounded-full">
              <ArrowUpRight className="w-4 h-4" />
              11.01%
            </div>
          </div>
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
