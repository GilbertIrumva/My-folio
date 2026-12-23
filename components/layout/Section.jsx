import React from 'react';

export default function Section({ children, id, className = '' }) {
  return (
    <section
      id={id}
      className={`py-20 lg:py-28 border-b border-[#E5E7EB] bg-[#FFFFFF] ${className}`}
    >
      {children}
    </section>
  );
}
