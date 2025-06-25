import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import { User } from '@/types';

const Show = () => {
  const { user } = usePage<{
    user: User & {
      user_details?: {
        cnic_no: string;
        father_name: string;
        gender: string;
        marital_status: string;
        contact_no: string;
        other_contact_no: string;
        date_of_birth: string;
        permanent_address: string;
        temporary_address: string;
        nationality: string;
        passport_no: string;
        occupation: string;
      };
    };
  }>().props;

  return (
    <div>
      <Head title={`${user.name}`} />
      <div>
        <h1 className="mb-6 text-2xl font-bold">
          <Link
            href={route('customers')}
            className="text-indigo-600 hover:text-indigo-700"
          >
            Customers
          </Link>
          <span className="font-medium text-indigo-600"> /</span> View {user.name}
        </h1>
      </div>

      <div className="max-w-5xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
        <div className="grid gap-6 p-6 lg:grid-cols-3">
          {/* Basic Information Section */}
          <div className="col-span-3">
            <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Basic Information</h2>
          </div>

          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <div className="mt-1 text-gray-900">{user.name}</div>
          </div>

          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <div className="mt-1 text-gray-900">{user.email}</div>
          </div>

          {/* Personal Details Section */}
          <div className="col-span-3">
            <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Personal Details</h2>
          </div>

          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700">CNIC</label>
            <div className="mt-1 text-gray-900">{user.user_details?.cnic_no || '-'}</div>
          </div>

          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700">Father's Name</label>
            <div className="mt-1 text-gray-900">{user.user_details?.father_name || '-'}</div>
          </div>

          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700">Gender</label>
            <div className="mt-1 text-gray-900 capitalize">{user.user_details?.gender || '-'}</div>
          </div>

          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700">Marital Status</label>
            <div className="mt-1 text-gray-900 capitalize">{user.user_details?.marital_status || '-'}</div>
          </div>

          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700">Contact No</label>
            <div className="mt-1 text-gray-900">{user.user_details?.contact_no || '-'}</div>
          </div>

          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700">Other Contact No</label>
            <div className="mt-1 text-gray-900">{user.user_details?.other_contact_no || '-'}</div>
          </div>

          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
            <div className="mt-1 text-gray-900">{user.user_details?.date_of_birth || '-'}</div>
          </div>

          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700">Nationality</label>
            <div className="mt-1 text-gray-900">{user.user_details?.nationality || '-'}</div>
          </div>

          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700">Passport No</label>
            <div className="mt-1 text-gray-900">{user.user_details?.passport_no || '-'}</div>
          </div>

          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700">Occupation</label>
            <div className="mt-1 text-gray-900">{user.user_details?.occupation || '-'}</div>
          </div>

          {/* Address Section */}
          <div className="col-span-3">
            <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Address Information</h2>
          </div>

          <div className="col-span-3">
            <label className="block text-sm font-medium text-gray-700">Permanent Address</label>
            <div className="mt-1 text-gray-900">{user.user_details?.permanent_address || '-'}</div>
          </div>

          <div className="col-span-3">
            <label className="block text-sm font-medium text-gray-700">Temporary Address</label>
            <div className="mt-1 text-gray-900">{user.user_details?.temporary_address || '-'}</div>
          </div>
        </div>

        <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
          <Link
            href={route('customers')}
            className="text-indigo-600 hover:text-indigo-800"
          >
            Back to Customers
          </Link>
        </div>
      </div>
    </div>
  );
};

/**
 * Persistent Layout (Inertia.js)
 *
 * [Learn more](https://inertiajs.com/pages#persistent-layouts)
 */
Show.layout = (page: React.ReactNode) => <MainLayout children={page} />;

export default Show;
