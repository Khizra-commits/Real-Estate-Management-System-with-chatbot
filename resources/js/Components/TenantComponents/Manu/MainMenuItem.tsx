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
  const isActive = isNavigable ? route().current(link + '*') : false;

  const wrapperClasses = classNames(
    'relative group mb-2',
    {
      'before:absolute before:-left-2 before:top-0 before:h-full before:w-1 before:bg-[#00648E] before:rounded-r-md': isActive,
    }
  );

  const buttonClasses = classNames(
    'flex items-center py-0.5 px-1 space-x-3 w-medium transition-all duration-300 cursor-pointer',
    {
      'bg-[#E0F2F8] text-[#00648E] rounded-lg shadow-sm': isActive,
      'hover:bg-blue-50 text-gray-700 hover:text-[#00648E]': !isActive,
    },
    extraClasses
  );

  const iconClasses = classNames(
    'transition-colors duration-200 text-base',
    {
      'text-[#00648E]': isActive,
      'text-gray-500 group-hover:text-[#00648E]': !isActive,
    }
  );

  const textClasses = classNames(
    'text-sm transition-colors duration-200',
    {
      'text-[#00648E] font-medium': isActive,
      'text-gray-600 group-hover:text-[#00648E]': !isActive,
    }
  );

  return (
    <div className={wrapperClasses}>
      {isNavigable ? (
        <Link href={route(link)} className={buttonClasses}>
          <div className={iconClasses}>{icon}</div>
          <div className={textClasses}>{text}</div>
          {rightIcon && <div className="ml-auto">{rightIcon}</div>}
        </Link>
      ) : (
        <div onClick={onClick} className={buttonClasses}>
          <div className={iconClasses}>{icon}</div>
          <div className={textClasses}>{text}</div>
          {rightIcon && <div className="ml-auto">{rightIcon}</div>}
        </div>
      )}
    </div>
  );
}
