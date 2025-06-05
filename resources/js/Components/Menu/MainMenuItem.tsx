import { Link } from '@inertiajs/react';
import classNames from 'classnames';

interface MainMenuItemProps {
  icon?: React.ReactNode;
  link: string;
  text: string;
}

export default function MainMenuItem({ icon, link, text }: MainMenuItemProps) {
  const isActive = route().current(link + '*');

  const iconClasses = classNames({
    'text-blue': isActive,
    'text-black-400 group-hover:text-blue': !isActive
  });

  const textClasses = classNames({
    'text-blue': isActive,
    'text-black-400 group-hover:text-blue': !isActive
  });

  return (
    <div className="mb-1">
      <Link
        href={route(link)}
        className="flex items-center group py-3 space-x-3 cursor-pointer hover:text-[#00648E]"
      >
        <div className={iconClasses}>{icon}</div>
        <div className={textClasses}>{text}</div>
      </Link>
    </div>
  );
}
