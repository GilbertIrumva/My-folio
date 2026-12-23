'use client';

export default function Logo({ className = '', variant = 'light' }) {
  const isDark = variant === 'dark';

  return (
    <div className={`flex items-center gap-3 group select-none ${className}`}>
      {/* Monogram emblem removed as per request */}

      {/* Identity typography */}
      <div className="flex flex-col">
        <span
          className={`font-sans text-base font-black tracking-tight transition-colors leading-none ${
            isDark ? 'text-white' : 'text-[#242B27] group-hover:text-[#174C3C]'
          }`}
        >
          Gilbert Irumva
        </span>
        <span
          className={`text-[10px] font-mono uppercase tracking-[0.18em] font-bold mt-1 leading-none ${
            isDark ? 'text-[#D8A94E]' : 'text-[#4F6C56]'
          }`}
        >
          Software Developer
        </span>
      </div>
    </div>
  );
}
