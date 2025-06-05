// import { Link, usePage, router } from '@inertiajs/react';
// import MainLayout from '@/Layouts/TenantLayout';
// import FilterBar from '@/Components/FilterBar/FilterBar';
// import Pagination from '@/Components/Pagination/Pagination';
// import { PaginatedData, User } from '@/types';
// import Table from '@/Components/Table/Table';
// import { Pencil, Trash2, UserPlus, Eye } from 'lucide-react';
// import ConfirmationDialog from '@/Components/Dialog/ConfirmationDialog';
// import { useState } from 'react';

// const Index = () => {
//   const { users } = usePage<{ users: PaginatedData<User> }>().props;
//   const [deleteDialog, setDeleteDialog] = useState<{
//     isOpen: boolean;
//     userId: number | null;
//   }>({
//     isOpen: false,
//     userId: null
//   });

//   const {
//     data,
//     meta: { links }
//   } = users;

//   const handleDelete = (userId: number) => {
//     setDeleteDialog({
//       isOpen: true,
//       userId
//     });
//   };

//   const handleConfirmDelete = () => {
//     if (deleteDialog.userId) {
//       router.delete(route('users.destroy', deleteDialog.userId));
//     }
//   };

//   const handleCloseDelete = () => {
//     setDeleteDialog(prev => ({ ...prev, isOpen: false }));
//   };

//   return (
//     <div>
//       <h1 className="mb-8 text-3xl font-bold">Users</h1>
//       <div className="flex items-center justify-between mb-6">
//         <FilterBar />
//         <Link
//           className="btn-indigo focus:outline-none"
//           href={route('users.create')}
//         >
//           <span>Create</span>
//           <span className="hidden md:inline"> User</span>
//         </Link>
//       </div>
//       <Table
//         columns={[
//           {
//             label: 'Name',
//             name: 'name',
//             renderCell: row => (
//               <>
//                 <>{row.name}</>
//                 {row.deleted_at && (
//                   <Trash2 size={16} className="ml-2 text-gray-400" />
//                 )}
//               </>
//             )
//           },
//           { label: 'Email', name: 'email' },
//           {
//             label: 'Roles',
//             name: 'roles',
//             renderCell: row => row.roles.length > 0 ? row.roles.join(', ') : '-'
//           },
//           {
//             label: 'Actions',
//             name: 'actions',
//             renderCell: row => (
//               <div className="flex items-center space-x-3">
//                 <Link
//                   href={route('users.show', row.id)}
//                   className="text-blue-600 hover:text-blue-800"
//                   title="View Details"
//                 >
//                   <Eye size={18} />
//                 </Link>
//                 <Link
//                   href={route('users.edit', row.id)}
//                   className="text-indigo-600 hover:text-indigo-800"
//                   title="Edit"
//                 >
//                   <Pencil size={18} />
//                 </Link>
//                 <button
//                   onClick={() => handleDelete(row.id)}
//                   className="text-red-600 hover:text-red-800"
//                   title="Delete"
//                 >
//                   <Trash2 size={18} />
//                 </button>
//                 <Link
//                   href={route('users.assign-role', row.id)}
//                   className="text-green-600 hover:text-green-800"
//                   title="Assign Role"
//                 >
//                   <UserPlus size={18} />
//                 </Link>
//               </div>
//             )
//           }
//         ]}
//         rows={data}
//       />
//       <Pagination links={links} />

//       <ConfirmationDialog
//         isOpen={deleteDialog.isOpen}
//         onClose={handleCloseDelete}
//         onConfirm={handleConfirmDelete}
//         title="Delete User"
//         message="Are you sure you want to delete this user? This action cannot be undone."
//         confirmText="Delete"
//         type="danger"
//       />
//     </div>
//   );
// };

// /**
//  * Persistent Layout (Inertia.js)
//  *
//  * [Learn more](https://inertiajs.com/pages#persistent-layouts)
//  */
// Index.layout = (page: React.ReactNode) => (
//   <MainLayout title="Users" children={page} />
// );

// export default Index;
