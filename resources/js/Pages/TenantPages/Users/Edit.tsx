import React from 'react';
import { Head } from '@inertiajs/react';
import { Link, usePage, useForm, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import DeleteButton from '@/Components/Button/DeleteButton';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import SelectInput from '@/Components/Form/SelectInput';
import FileInput from '@/Components/Form/FileInput';
import TrashedMessage from '@/Components/Messages/TrashedMessage';
import { User } from '@/types';
import FieldGroup from '@/Components/Form/FieldGroup';

interface Props {
  user: User & {
    password: string;
    photo: File | null;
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
      department_id: number;
      designation_id : number;
      blood_group: string;
    };
  };
  designations: { id: number; title: string }[];
  departments: { id: number; name: string }[];
}

const Edit = () => {
  const { user, designations, departments } = usePage<Props>().props;
  const { data, setData, errors, post, processing, setError, clearErrors } = useForm({
    // User fields
    name: user.name || '',
    email: user.email || '',
    photo: user.photo || null,
    password: '',
    password_confirmation: '',

    // User Details fields
    cnic_no: user.user_details?.cnic_no || '',
    father_name: user.user_details?.father_name || '',
    gender: user.user_details?.gender || '',
    marital_status: user.user_details?.marital_status || '',
    contact_no: user.user_details?.contact_no || '',
    other_contact_no: user.user_details?.other_contact_no || '',
    date_of_birth: user.user_details?.date_of_birth || '',
    permanent_address: user.user_details?.permanent_address || '',
    temporary_address: user.user_details?.temporary_address || '',
    nationality: user.user_details?.nationality || '',
    department_id: user.user_details?.department_id || '',
    designation_id: user.user_details?.designation_id || '',
    blood_group: user.user_details?.blood_group || '',
    salary_mode: user.user_details?.salary_mode || '',
    // NOTE: When working with Laravel PUT/PATCH requests and FormData
    // you SHOULD send POST request and fake the PUT request like this.
    _method: 'put'
  });

  // Format validation functions
  const validateCNIC = (value: string) => {
    const cnicRegex = /^\d{5}-\d{7}-\d{1}$/;
    return cnicRegex.test(value);
  };

  const validatePhone = (value: string) => {
    // Remove all spaces and check if it matches the pattern
    const cleaned = value.replace(/\s/g, '');
    const phoneRegex = /^(\+92|0)?[0-9]{10}$/;
    return phoneRegex.test(cleaned);
  };

  const formatCNIC = (value: string) => {
    // Remove all non-digits
    const cleaned = value.replace(/\D/g, '');
    // Format as XXXXX-XXXXXXX-X
    if (cleaned.length <= 5) return cleaned;
    if (cleaned.length <= 12) return `${cleaned.slice(0, 5)}-${cleaned.slice(5)}`;
    return `${cleaned.slice(0, 5)}-${cleaned.slice(5, 12)}-${cleaned.slice(12, 13)}`;
  };

  const formatPhone = (value: string) => {
    // Remove all non-digits
    const cleaned = value.replace(/\D/g, '');
    // Format as +92 XXX XXXXXXX
    if (cleaned.length <= 2) return cleaned;
    if (cleaned.length <= 5) return `+${cleaned.slice(0, 2)} ${cleaned.slice(2)}`;
    return `+${cleaned.slice(0, 2)} ${cleaned.slice(2, 5)} ${cleaned.slice(5)}`;
  };

  const handleCNICChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formattedValue = formatCNIC(e.target.value);
    setData('cnic_no', formattedValue);
    if (!validateCNIC(formattedValue)) {
      setError('cnic_no', 'Please enter a valid CNIC number (XXXXX-XXXXXXX-X)');
    } else {
      clearErrors('cnic_no');
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'contact_no' | 'other_contact_no') => {
    const formattedValue = formatPhone(e.target.value);
    setData(field, formattedValue);
    if (!validatePhone(formattedValue)) {
      setError(field, 'Please enter a valid contact number (+92 XXX XXXXXXX)');
    } else {
      clearErrors(field);
    }
  };

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Validate formats before submission
    let hasErrors = false;

    if (!validateCNIC(data.cnic_no)) {
      setError('cnic_no', 'Please enter a valid CNIC number (XXXXX-XXXXXXX-X)');
      hasErrors = true;
    }
    if (!validatePhone(data.contact_no)) {
      setError('contact_no', 'Please enter a valid contact number (+92 XXX XXXXXXX)');
      hasErrors = true;
    }
    if (data.other_contact_no && !validatePhone(data.other_contact_no)) {
      setError('other_contact_no', 'Please enter a valid alternative contact number (+92 XXX XXXXXXX)');
      hasErrors = true;
    }

    if (hasErrors) return;

    // NOTE: We are using POST method here, not PUT/PATCH. See comment above.
    post(route('users.update', user.id));
  }

  function destroy() {
    if (confirm('Are you sure you want to delete this user?')) {
      router.delete(route('users.destroy', user.id));
    }
  }

  function restore() {
    if (confirm('Are you sure you want to restore this user?')) {
      router.put(route('users.restore', user.id));
    }
  }

  return (
    <div>
      <Head title={`${data.name}`} />
      <div>
        <h1 className="mb-6 text-2xl font-bold">
          <Link
            href={route('users')}
            className="text-indigo-600 hover:text-indigo-700"
          >
            Employees
          </Link>
          <span className="font-medium text-indigo-600"> /</span> Edit {user.name}
        </h1>
      </div>
      {user.deleted_at && (
        <TrashedMessage
          message="This user has been deleted."
          onRestore={restore}
        />
      )}
      <div className="max-w-5xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 p-6 lg:grid-cols-3">
            {/* Basic Information Section */}
            <div className="col-span-3">
              <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Basic Information</h2>
            </div>

            <FieldGroup
              label="Name *"
              name="name"
              error={errors.name}
            >
              <TextInput
                name="name"
                error={errors.name}
                value={data.name}
                onChange={e => setData('name', e.target.value)}
                required
                placeholder="Enter full name"
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Email *"
              name="email"
              error={errors.email}
            >
              <TextInput
                name="email"
                type="email"
                error={errors.email}
                value={data.email}
                onChange={e => setData('email', e.target.value)}
                required
                placeholder="Enter email address"
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Photo"
              name="photo"
              error={errors.photo}
            >
              <FileInput
                name="photo"
                error={errors.photo}
                value={data.photo}
                onChange={e => setData('photo', e.target.files ? e.target.files[0] : null)}
                accept="image/*"
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
              {user.photo && (
                <div className="mt-2">
                  <img
                    src={user.photo}
                    alt="User Photo"
                    className="w-24 h-24 object-cover rounded-md"
                  />
                </div>
              )}
            </FieldGroup>

            <FieldGroup
              label="Password"
              name="password"
              error={errors.password}
            >
              <TextInput
                name="password"
                type="password"
                error={errors.password}
                value={data.password}
                onChange={e => setData('password', e.target.value)}
                placeholder="Leave blank to keep current password"
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Confirm Password"
              name="password_confirmation"
              error={errors.password_confirmation}
            >
              <TextInput
                name="password_confirmation"
                type="password"
                error={errors.password_confirmation}
                value={data.password_confirmation}
                onChange={e => setData('password_confirmation', e.target.value)}
                placeholder="Confirm new password"
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            {/* Personal Details Section */}
            <div className="col-span-3">
              <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Personal Details</h2>
            </div>

            <FieldGroup
              label="CNIC # *"
              name="cnic_no"
              error={errors.cnic_no}
            >
              <TextInput
                name="cnic"
                error={errors.cnic_no}
                value={data.cnic_no}
                onChange={handleCNICChange}
                required
                placeholder="XXXXX-XXXXXXX-X"
                maxLength={15}
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Father Name *"
              name="father_name"
              error={errors.father_name}
            >
              <TextInput
                name="father_name"
                error={errors.father_name}
                value={data.father_name}
                onChange={e => setData('father_name', e.target.value)}
                required
                placeholder="Enter father's name"
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Gender"
              name="gender"
              error={errors.gender}
            >
              <SelectInput
                name="gender"
                error={errors.gender}
                value={data.gender}
                onChange={e => setData('gender', e.target.value)}
                options={[
                  { value: '', label: 'Select Gender' },
                  { value: 'male', label: 'Male' },
                  { value: 'female', label: 'Female' }
                ]}
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Marital Status"
              name="marital_status"
              error={errors.marital_status}
            >
              <SelectInput
                name="marital_status"
                error={errors.marital_status}
                value={data.marital_status}
                onChange={e => setData('marital_status', e.target.value)}
                options={[
                  { value: '', label: 'Select Marital Status' },
                  { value: 'single', label: 'Single' },
                  { value: 'married', label: 'Married' },
                  { value: 'divorced', label: 'Divorced' },
                  { value: 'widowed', label: 'Widowed' }
                ]}
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Joining Date"
              name="joining_date"
              error={errors.joining_date}
            >
              <TextInput
                name="joining_date"
                type="date"
                error={errors.joining_date}
                value={data.joining_date}
                onChange={e => setData('joining_date', e.target.value)}
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Department"
              name="department_id"
              error={errors.department_id}
            >
              <SelectInput
                name="department_id"
                error={errors.department_id}
                value={data.department_id}
                onChange={e => setData('department_id', e.target.value)}
                options={[
                  { value: '', label: 'Select Department' },
                   ...departments.map(dept => ({
                    value: dept.id.toString(),
                    label: dept.name
                  })),
                ]}
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Designation"
              name="designation_id"
              error={errors.designation_id}
            >
              <SelectInput
                name="designation_id"
                error={errors.designation_id}
                value={data.designation_id}
                onChange={e => setData('designation_id', e.target.value)}
                options={[
                  { value: '', label: 'Select Designation' },
                  ...designations.map(desig => ({
                    value: desig.id.toString(),
                    label: desig.title,
                  })),
                ]}
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Blood Group"
              name="blood_group"
              error={errors.blood_group}
            >
              <SelectInput
                name="blood_group"
                error={errors.blood_group}
                value={data.blood_group}
                onChange={e => setData('blood_group', e.target.value)}
                options={[
                  {value: '', label: 'Select Blood Group'},
                  {value: 'A+', label: 'A+'},
                  {value: 'A-', label: 'A-'},
                  {value: 'B+', label: 'B+'},
                  {value: 'B-', label: 'B-'},
                  {value: 'AB+', label: 'AB+'},
                  {value: 'AB-', label: 'AB-'},
                  {value: 'O+', label: 'O+'},
                  {value: 'O-', label: 'O-'}
                ]}
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Salary Mode"
              name="salary_mode"
              error={errors.salary_mode}
            >
              <SelectInput
                name="salary_mode"
                error={errors.salary_mode}
                value={data.salary_mode}
                onChange={e => setData('salary_mode', e.target.value)}
                options={[
                  { value: '', label: 'Select Salary Mode' },
                  { value: 'cash', label: 'Cash' },
                  { value: 'cash_deposit', label: 'Cash Deposit' },
                  { value: 'cheque', label: 'Cheque' },
                  { value: 'online', label: 'Online' }
                ]}
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Contact Number *"
              name="contact_no"
              error={errors.contact_no}
            >
              <TextInput
                name="contact_no"
                error={errors.contact_no}
                value={data.contact_no}
                onChange={e => handlePhoneChange(e, 'contact_no')}
                required
                placeholder="+92 XXX XXXXXXX"
                maxLength={15}
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Other Contact Number"
              name="other_contact_no"
              error={errors.other_contact_no}
            >
              <TextInput
                name="other_contact_no"
                error={errors.other_contact_no}
                value={data.other_contact_no}
                onChange={e => handlePhoneChange(e, 'other_contact_no')}
                placeholder="+92 XXX XXXXXXX"
                maxLength={15}
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Date of Birth"
              name="date_of_birth"
              error={errors.date_of_birth}
            >
              <TextInput
                name="date_of_birth"
                type="date"
                error={errors.date_of_birth}
                value={data.date_of_birth}
                onChange={e => setData('date_of_birth', e.target.value)}
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

            <FieldGroup
              label="Nationality"
              name="nationality"
              error={errors.nationality}
            >
              <TextInput
                name="nationality"
                error={errors.nationality}
                value={data.nationality}
                onChange={e => setData('nationality', e.target.value)}
                placeholder="Enter nationality"
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>
            <FieldGroup
              label="Permanent Address"
              name="permanent_address"
              error={errors.permanent_address}
              className="col-span-3"
            >
              <textarea
                name="permanent_address"
                value={data.permanent_address}
                onChange={e => setData('permanent_address', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                rows={3}
                placeholder="Enter permanent address"
              />
            </FieldGroup>

            <FieldGroup
              label="Temporary Address"
              name="temporary_address"
              error={errors.temporary_address}
              className="col-span-3"
            >
              <textarea
                name="temporary_address"
                value={data.temporary_address}
                onChange={e => setData('temporary_address', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                rows={3}
                placeholder="Enter temporary address"
              />
            </FieldGroup>

            <div className="col-span-3">
              <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Document Uploads</h2>
            </div>

            <FieldGroup
              label="CNIC"
              name="cnic"
              error={errors.cnic}
            >
              <FileInput
                name="cnic"
                error={errors.cnic}
                onChange={e => setData('cnic', e.target.files ? e.target[0] : null)}
                accept=".pdf,.jpg,.jpeg,.png"
              />
            </FieldGroup>
            <FieldGroup
              label="CV"
              name="cv"
              error={errors.cv}
            >
              <FileInput
                name="cv"
                error={errors.cv}
                onChange={e => setData('cv', e.target.files ? e.target[0] : null)}
                accept=".pdf,.doc,.docx"
              />
            </FieldGroup>
            <FieldGroup
              label="Degree Certificates"
              name="degree_certificates"
              error={errors.degree_certificates}
            >
              <FileInput
                name="degree_certificates"
                error={errors.degree_certificates}
                onChange={e => setData('degree_certificates', e.target.files ? e.target[0] : null)}
                accept=".pdf,.jpg,.jpeg,.png"
              />
            </FieldGroup>
            <FieldGroup
              label="Experience Letters"
              name="experience_letters"
              error={errors.experience_letters}
            >
              <FileInput
                name="experience_letters"
                error={errors.experience_letters}
                onChange={e => setData('experience_letters', e.target.files ? e.target[0] : null)}
                accept=".pdf,.jpg,.jpeg,.png"
                className="focus:ring-indigo-500 focus:border-indigo-500"
              />
            </FieldGroup>

          </div>
          <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
            {!user.deleted_at && (
              <DeleteButton onDelete={destroy}>Delete User</DeleteButton>
            )}
            <LoadingButton
              loading={processing}
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Update User
            </LoadingButton>
          </div>
        </form>
      </div>
    </div>
  );
};

/**
 * Persistent Layout (Inertia.js)
 *
 * [Learn more](https://inertiajs.com/pages#persistent-layouts)
 */
Edit.layout = (page: React.ReactNode) => <MainLayout children={page} />;

export default Edit;
