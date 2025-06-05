import { useState } from 'react';
import { Link } from '@inertiajs/react';
import Logo from '@/Components/Logo/Logo';
import MainMenu from '@/Components/Menu/MainMenu';
import { Menu } from 'lucide-react';

export default () => {
  const [menuOpened, setMenuOpened] = useState(false);
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white md:flex-shrink-0 md:w-56 md:justify-center">
      <Link className="mt-1" href="/">
        <Logo className="text-black fill-current" width="120" height="28" />
      </Link>
      <div className="relative md:hidden">
        <Menu
          color="black"
          size={32}
          onClick={() => setMenuOpened(true)}
          className="cursor-pointer"
        />
        <div className={`${menuOpened ? '' : 'hidden'} absolute right-0 z-20`}>
          <MainMenu className="relative z-20 px-8 py-4 pb-2 mt-2 bg-white-800 rounded shadow-lg" />
          <div
            onClick={() => {
              setMenuOpened(false);
            }}
            className="fixed inset-0 z-10 bg-white opacity-200"
          />
        </div>
      </div>
    </div>
  );
};
