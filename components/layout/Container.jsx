import React from 'react';

export default function Container({ children }) {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-10">
      {children}
    </div>
  );
}
