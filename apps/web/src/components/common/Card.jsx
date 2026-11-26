import React from 'react';

export const Card = ({
  children,
  className = '',
  hoverGlow = false,
  p = 'p-6',
  ...props
}) => {
  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200/80 shadow-xs ${p} ${
        hoverGlow
          ? 'hover:shadow-xl hover:border-purple-300 transition-all duration-300'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
