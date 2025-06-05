import cx from 'classnames';
import React, { useState } from 'react';

interface LoadingButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading: boolean;
}

export default function LoadingButton({
  loading,
  className,
  children,
  ...props
}: LoadingButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const classNames = cx(
    'flex items-center justify-center',
    'text-white text-sm font-medium rounded-md px-4 py-2',
    'focus:outline-none',
    {
      'pointer-events-none bg-opacity-75 select-none': loading,
    },
    className
  );

  const backgroundColor = isHovered ? 'rgb(0 105 150)' : 'rgb(0 130 190)';

  return (
    <button
      disabled={loading}
      className={classNames}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundColor,
        transition: 'background-color 0.2s ease-in-out',
      }}
      {...props}
    >
      {loading && <div className="mr-2 btn-spinner" />}
      {children}
    </button>
  );
}
