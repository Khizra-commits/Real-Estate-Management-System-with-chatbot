import React from 'react';

interface LogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  //
}

export default function Logo(props: LogoProps) {
  return (
    <img
      {...props}
      src="/estatech.png"
      alt="Estatech Logo"
    />
  );
}
