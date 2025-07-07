import {usePage } from '@inertiajs/react';
import TenantLayout from '@/Layouts/TenantLayout';
import {
  Layers,
  Map,
  BadgeCheck,
  BadgeX,
  FileCheck,
  CalendarCheck2,
  CalendarX2,
  FileClock,
  CheckCircle,
} from "lucide-react";
function DashboardPage() {

  const { stats } = (usePage().props as unknown) as {
    stats: {
      totalPlots: number;
      totalBlocks: number;
      soldPlots: number;
      unsoldPlots: number;
      totalBookings: number;
      approvedBookings: number;
      unapprovedBookings: number;
      cancelledBookings: number;
      plotBookings: number;
      pendingVouchers: number;
    };
  };

  return (
    <div>
      <h1 className="mb-4 text-xl font-bold">Welcome back! 👋</h1>
      <p className="mb-12 text-sm leading-normal" > Track your inventory, bookings, employees and more! </p>

      {/* === Plot Stats Section === */}
      <div className="mb-10">
        <h2 className="text-sm font-semibold mb-4 text-gray-700">🧱 Plot Overview</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
          {[
            {
              label: "Total Plots",
              count: stats.totalPlots,
              icon: <Map className="w-6 h-6 text-gray-600" />,
            },
            {
              label: "Total Blocks",
              count: stats.totalBlocks,
              icon: <Layers className="w-6 h-6 text-gray-600" />,
            },
            {
              label: "Sold Plots",
              count: stats.soldPlots,
              icon: <CheckCircle className="w-6 h-6 text-green-600" />,
            },
            {
              label: "Unsold Plots",
              count: stats.unsoldPlots,
              icon: <BadgeX className="w-6 h-6 text-red-600" />,
            },
          ].map((card, i) => (
            <div
              key={i}
              className="rounded-xl border border-gray-200 bg-[#0082BE] p-2 shadow-sm hover:shadow-lg transition"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="rounded-xl bg-gray-100 p-1">{card.icon}</div>
                <span className="text-white text-sm">{card.label}</span>
              </div>
              <div className="text-2xl font-bold text-sm text-white">{card.count}</div>
            </div>
          ))}
        </div>
      </div>

      {/* === Booking Stats Section === */}
      <div>
        <h2 className="text-sm font-semibold mb-4 text-gray-700">📅 Booking Overview</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {[
            {
              label: "Total Bookings",
              count: stats.totalBookings,
              icon: <CalendarCheck2 className="w-6 h-6 text-blue-600" />,
            },
            {
              label: "Approved Bookings",
              count: stats.approvedBookings,
              icon: <BadgeCheck className="w-6 h-6 text-green-600" />,
            },
            {
              label: "Unapproved Bookings",
              count: stats.unapprovedBookings,
              icon: <BadgeX className="w-6 h-6 text-yellow-600" />,
            },
            {
              label: "Cancelled Bookings",
              count: stats.cancelledBookings,
              icon: <CalendarX2 className="w-6 h-6 text-red-600" />,
            },
            {
              label: "Plot Bookings",
              count: stats.plotBookings,
              icon: <FileCheck className="w-6 h-6 text-indigo-600" />,
            },
            {
              label: "Pending Vouchers",
              count: stats.pendingVouchers,
              icon: <FileClock className="w-6 h-6 text-orange-600" />,
            },
          ].map((card, i) => (
            <div
              key={i}
              className="rounded-xl border border-gray-200 bg-[#0082BE] p-2 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="rounded-xl bg-white text-sm p-1">{card.icon}</div>
                <span className="text-white text-sm">{card.label}</span>
              </div>
              <div className="text-2xl font-bold text-white text-sm">{card.count}</div>
            </div>
          ))}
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
  <TenantLayout title="Tenant Dashboard" children={page} />
);

export default DashboardPage;
