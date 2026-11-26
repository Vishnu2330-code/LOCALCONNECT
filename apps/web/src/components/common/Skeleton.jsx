import React from 'react';

export const Skeleton = ({ className = '', count = 1 }) => {
  return (
    <>
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className={`bg-slate-200 rounded-xl animate-pulse ${className}`}
        />
      ))}
    </>
  );
};

export default Skeleton;
