import { Link, useForm, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import React from 'react';

interface Props {
  bank: {
    id: number;
    title: string;
    account_no: string;
    branch_code: string;
    swift_code: string;
    bank_name: string;
    location: string;
  };
}

const Edit = () => {
  const { bank } = usePage<Props>().props;
  const { data, setData, errors, put, processing } = useForm({
    title: bank.title,
    account_no: bank.account_no,
    branch_code: bank.branch_code,
    swift_code: bank.swift_code,
    bank_name: bank.bank_name,
    location: bank.location,
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    put(route('banks.update', bank.id));
  };

  return (
    <div>
      <div>
        <h1 className="mb-6 text-2xl font-bold">
          <Link
            href={route('banks')}
            className="text-[#00648E] hover:text-[#0076A8]"
          >
            Banks
          </Link>
          <span className="font-medium text-indigo-600"> /</span> Edit Bank
        </h1>
      </div>

      <div className="max-w-5xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
        <form onSubmit={submit}>
          <div className="grid gap-6 p-6 lg:grid-cols-3">

            <FieldGroup label="Title *" name="title">
              <TextInput
                name="title"
                required
                value={data.title}
                onChange={(e) => setData('title', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Account No *" name="account_no">
              <TextInput
                name="account_no"
                required
                value={data.account_no}
                onChange={(e) => setData('account_no', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Branch Code *" name="branch_code">
              <TextInput
                name="branch_code"
                required
                value={data.branch_code}
                onChange={(e) => setData('branch_code', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Swift Code" name="swift_code">
              <TextInput
                name="swift_code"
                value={data.swift_code}
                onChange={(e) => setData('swift_code', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Bank Name *" name="bank_name">
              <TextInput
                name="bank_name"
                required
                value={data.bank_name}
                onChange={(e) => setData('bank_name', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Location *" name="location">
              <TextInput
                name="location"
                required
                value={data.location}
                onChange={(e) => setData('location', e.target.value)}
              />
            </FieldGroup>

          </div>

          <div className="flex items-center justify-end px-6 py-4 bg-gray-50 border-t border-gray-200">
            <LoadingButton
              loading={processing}
              type="submit"
              className="btn-indigo"
            >
              Update Bank
            </LoadingButton>
          </div>
        </form>
      </div>
    </div>
  );
};

Edit.layout = (page: React.ReactNode) => (
  <MainLayout title="Edit Bank" children={page} />
);

export default Edit;
