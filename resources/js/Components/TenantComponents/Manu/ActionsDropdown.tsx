// components/ActionsDropdown.tsx
import { Link } from '@inertiajs/react';
import { Eye, Edit, Trash2, MoreVertical } from 'lucide-react';
import { useState } from 'react';

interface ActionsDropdownProps {
  viewRoute?: string;
  editRoute?: string;
  onDelete: () => void;
}

const ActionsDropdown = ({ viewRoute, editRoute, onDelete }: ActionsDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        className="p-1 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <MoreVertical size={16} className="text-gray-400" />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
          <div className="py-1">
            {viewRoute && (
              <Link
                href={viewRoute}
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <Eye size={14} className="mr-2" />
                <span>View</span>
              </Link>
            )}
            {editRoute && (
              <Link
                href={editRoute}
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <Edit size={14} className="mr-2" />
                <span>Edit</span>
              </Link>
            )}
            <button
              onClick={() => {
                onDelete();
                setIsOpen(false);
              }}
              className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              <Trash2 size={16} className="mr-2 text-gray-700" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActionsDropdown;