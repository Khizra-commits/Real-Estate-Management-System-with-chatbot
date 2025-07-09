import { Link } from '@inertiajs/react';
import classNames from 'classnames';

interface MainMenuItemProps {
  icon?: React.ReactNode;
  link: string;
  text: string;
  extraClasses?: string;
  onClick?: () => void;
  rightIcon?: React.ReactNode;
}

export default function MainMenuItem({
  icon,
  link,
  text,
  extraClasses,
  onClick,
  rightIcon,
}: MainMenuItemProps) {
  const isNavigable = link !== '#' && !onClick;
  const isActive = !isNavigable ? false : route().current(link + '*');

  const iconClasses = classNames({
    'text-blue': isActive,
    'text-black-400 group-hover:text-blue': !isActive,
  });

  const textClasses = classNames({
    'text-blue': isActive,
    'text-black-200 group-hover:text-blue': !isActive,
    'text-sm': true,
  });

  const wrapperClasses = classNames(
    'flex items-center py-0.5 group space-x-2 cursor-pointer hover:text-[#00648E]',
    {
      'bg-gray-100 text-[#00648E] rounded shadow': isActive,
    },
    extraClasses
  );

  return (
    <div className="mb-2">
      {isNavigable ? (
        <Link href={route(link)} className={wrapperClasses}>
          <div className={iconClasses}>{icon}</div>
          <div className={textClasses}>{text}</div>
          {rightIcon && <div className="ml-auto">{rightIcon}</div>}
        </Link>
      ) : (
        <div onClick={onClick} className={wrapperClasses}>
          <div className={iconClasses}>{icon}</div>
          <div className={textClasses}>{text}</div>
          {rightIcon && <div className="ml-auto">{rightIcon}</div>}
        </div>
      )}
    </div>
  );
}
