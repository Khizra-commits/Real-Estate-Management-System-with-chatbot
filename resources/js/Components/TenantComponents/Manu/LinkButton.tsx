import React from 'react';
import { Link } from '@inertiajs/react';

interface LinkButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

const LinkButton: React.FC<LinkButtonProps> = ({ href, children, className = '' }) => {
  return (
    <Link
      href={href}
      className={`inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-[#0082BE] ${className}`}
      style={{
        transition: 'background-color 0.2s ease-in-out',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'rgb(0 105 150)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'rgb(0 130 190)';
      }}
    >
      {children}
    </Link>
  );
};

export default LinkButton;
