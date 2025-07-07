import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import { ChevronDown } from 'lucide-react';

export default () => {
  const { auth } = usePage<PageProps>().props;
  const [menuOpened, setMenuOpened] = useState(false);

  return (
    <div className="flex items-center justify-between w-full p-4 text-sm bg-white border-b md:py-0 md:px-12 d:text-md">
      {/* Left-aligned content (if any) can go here */}
      <div className="ml-auto"> {/* Push the user section to the right */}
        <div className="relative">
          <div
            className="flex items-center cursor-pointer select-none group"
            onClick={() => setMenuOpened(true)}
          >
            <div className="mr-1 text-gray-800 text-sm whitespace-nowrap group-hover:text-indigo-600 text-sm focus:text-indigo-600">
              <span>{auth.user.name}</span>
            </div>
            <ChevronDown
              size={20}
              className="text-gray-800 text-sm group-hover:text-indigo-600"
            />
          </div>
          <div className={menuOpened ? '' : 'hidden'}>
            <div className="absolute top-0 right-0 left-auto z-20 py-2 mt-8 text-sm whitespace-nowrap bg-white rounded shadow-xl">
              <Link
                href="#"
                className="block px-6 py-2 text-sm hover:text-[#00648E]"
                onClick={() => setMenuOpened(false)}
              >
                My Profile
              </Link>
              <Link
                as="button"
                href={route('tenant.logout')}
                method="delete"
                className="block w-full px-6 py-2 text-left text-sm focus:outline-none hover:text-[#00648E]"
              >
                Logout
              </Link>
            </div>
            <div
              onClick={() => {
                setMenuOpened(false);
              }}
              className="fixed inset-0 z-10 bg-black opacity-25"
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};
