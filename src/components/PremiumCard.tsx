import { ReactNode, MouseEvent, useRef } from 'react';

interface PremiumCardProps {
  children: ReactNode;
  className?: string;
  featured?: boolean;
  onClick?: () => void;
}

/**
 * 21st.dev-inspired Premium Glass & Specular Card
 * Features:
 * - Translucent royal-violet glass surface with backdrop blur
 * - Subtle 1px top-edge specular light-catch hairline
 * - Smooth cursor-following radial spotlight glow on desktop hover
 */
export default function PremiumCard({
  children,
  className = '',
  featured = false,
  onClick,
}: PremiumCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spotlight-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl backdrop-blur-md transition-all duration-300 ${
        featured
          ? 'bg-gradient-to-br from-[#371d85]/90 via-[#281466]/92 to-[#1c0e4a]/95 border border-[#d4af37]/45 hover:border-[#f2cf66]/70 shadow-[0_14px_40px_rgba(16,8,45,0.42)]'
          : 'bg-gradient-to-b from-[#281566]/88 to-[#1d0f4a]/94 border border-white/[0.12] hover:border-[#a78bfa]/45 shadow-[0_10px_30px_rgba(14,7,40,0.34)] hover:shadow-[0_18px_42px_rgba(16,8,45,0.48)]'
      } ${className}`}
    >
      {/* Top 1px specular light-catch hairline */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px ${
          featured
            ? 'bg-gradient-to-r from-transparent via-[#FEF08A]/70 to-transparent'
            : 'bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:via-[#FDE68A]/55 transition-colors duration-300'
        }`}
      />

      {/* Interactive pointer-tracking spotlight halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: featured
            ? 'radial-gradient(420px circle at var(--spotlight-x, 50%) var(--spotlight-y, 20%), rgba(253, 230, 138, 0.14), rgba(168, 85, 247, 0.12) 45%, transparent 75%)'
            : 'radial-gradient(400px circle at var(--spotlight-x, 50%) var(--spotlight-y, 20%), rgba(167, 139, 250, 0.16), rgba(212, 175, 55, 0.08) 45%, transparent 75%)',
        }}
      />

      {/* Card content */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
