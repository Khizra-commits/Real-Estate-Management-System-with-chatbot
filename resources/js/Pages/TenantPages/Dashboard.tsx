import { Link } from '@inertiajs/react';
import TenantLayout from '@/Layouts/TenantLayout';
import { ArrowUpRight, ArrowDownRight, FolderKanban, CalendarCheck, User } from "lucide-react";

function DashboardPage() {
  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">Welcome back! 👋</h1>
      <p className="mb-12 leading-normal">
       This is your tenant dashboard. Manage your projects & bookings efficiently!
      </p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {/* Users Card */}
        <Link
          href={route('users')}
          className="block transition duration-200 ease-in-out transform hover:scale-[1.005]"
        >
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm
                          hover:border-[#91c3d8] hover:bg-[#f8fdff] hover:shadow-md transition">
            <div className="flex items-center gap-4 mb-4">
              <div className="rounded-xl bg-gray-100 p-3">
                <User className="w-6 h-6 text-gray-600" />
              </div>
              <span className="text-gray-500">Users</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-gray-900">5,359</div>
              <div className="flex items-center gap-1 px-2 py-1 text-sm font-medium text-green-700 bg-green-100 rounded-full">
                <ArrowUpRight className="w-4 h-4" />
                11.01%
              </div>
            </div>
          </div>
        </Link>

        {/* Projects Card */}
        <Link
          href={route('view.project')}
          className="block transition duration-200 ease-in-out transform hover:scale-[1.005]"
        >
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm
                          hover:border-[#91c3d8] hover:bg-[#f8fdff] hover:shadow-md transition">
            <div className="flex items-center gap-4 mb-4">
              <div className="rounded-xl bg-gray-100 p-3">
                <FolderKanban className="w-6 h-6 text-gray-600" />
              </div>
              <span className="text-gray-500">Projects</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-gray-900">3,782</div>
              <div className="flex items-center gap-1 px-2 py-1 text-sm font-medium text-green-700 bg-green-100 rounded-full">
                <ArrowUpRight className="w-4 h-4" />
                11.01%
              </div>
            </div>
          </div>
        </Link>

        {/* Bookings Card */}
        <Link
          href={route('bookings')}
          className="block transition duration-200 ease-in-out transform hover:scale-[1.005]"
        >
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm
                          hover:border-[#91c3d8] hover:bg-[#f8fdff] hover:shadow-md transition">
            <div className="flex items-center gap-4 mb-4">
              <div className="rounded-xl bg-gray-100 p-3">
                <CalendarCheck className="w-6 h-6 text-gray-600" />
              </div>
              <span className="text-gray-500">Bookings</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-gray-900">5,359</div>
              <div className="flex items-center gap-1 px-2 py-1 text-sm font-medium text-red-700 bg-red-100 rounded-full">
                <ArrowDownRight className="w-4 h-4" />
                9.05%
              </div>
            </div>
          </div>
        </Link>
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
  <TenantLayout title="Tenant Dashboard" children={page} />
);

export default DashboardPage;
