import React from 'react';

const BG_BY_TYPE = {
  pizza: 'from-[#FFF1E6] via-[#FFE4D1] to-[#FFD6BA]',
  burger: 'from-[#FEF3C7] via-[#FDE68A]/70 to-[#FCD34D]/50',
  pasta: 'from-[#FFF7ED] via-[#FFEDD5] to-[#FED7AA]/70',
  bowl: 'from-[#ECFDF5] via-[#D1FAE5]/80 to-[#A7F3D0]/50',
  fries: 'from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A]/70',
  drink: 'from-[#FFF1F2] via-[#FFE4E6] to-[#FECDD3]/70',
  dessert: 'from-[#FDF8F6] via-[#F5EBE0] to-[#E6CCB2]/60'
};

export default function DishArt({ modelType = 'pizza', modelColor = '#E85D2A' }) {
  const gradient = BG_BY_TYPE[modelType] || BG_BY_TYPE.pizza;

  return (
    <div
      className={`relative flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${gradient}`}
    >
      {/* Subtle decorative warm glow */}
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/40 blur-xl" />
      <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-white/35 blur-xl" />

      {modelType === 'pizza' && (
        <svg viewBox="0 0 120 120" className="h-28 w-28 drop-shadow-md transition duration-300 group-hover:scale-105 group-hover:rotate-3">
          <circle cx="60" cy="60" r="50" fill="#D99145" />
          <circle cx="60" cy="60" r="42" fill={modelColor} />
          <circle cx="60" cy="60" r="39" fill="#FEF08A" opacity="0.92" />
          <circle cx="44" cy="46" r="7" fill="#DC2626" />
          <circle cx="74" cy="48" r="7" fill="#DC2626" />
          <circle cx="58" cy="74" r="7" fill="#DC2626" />
          <circle cx="77" cy="71" r="5.5" fill="#1F2937" />
          <circle cx="42" cy="70" r="5.5" fill="#1F2937" />
          <ellipse cx="60" cy="56" rx="7" ry="4" fill="#16A34A" transform="rotate(-25 60 56)" />
          <ellipse cx="52" cy="36" rx="6" ry="3.5" fill="#16A34A" transform="rotate(20 52 36)" />
        </svg>
      )}

      {modelType === 'burger' && (
        <svg viewBox="0 0 120 120" className="h-28 w-28 drop-shadow-md transition duration-300 group-hover:scale-105">
          <path d="M22 54 C22 28, 98 28, 98 54 Z" fill="#D98A3C" />
          <ellipse cx="45" cy="40" rx="2.5" ry="1.4" fill="#FEF3C7" />
          <ellipse cx="60" cy="36" rx="2.5" ry="1.4" fill="#FEF3C7" />
          <ellipse cx="75" cy="41" rx="2.5" ry="1.4" fill="#FEF3C7" />
          <rect x="20" y="55" width="80" height="8" rx="4" fill="#4ADE80" />
          <polygon points="24,62 96,62 84,72 60,66 36,72" fill="#FACC15" />
          <rect x="22" y="68" width="76" height="14" rx="7" fill="#5C3317" />
          <rect x="24" y="83" width="72" height="14" rx="6" fill="#E09F5A" />
        </svg>
      )}

      {modelType === 'pasta' && (
        <svg viewBox="0 0 120 120" className="h-28 w-28 drop-shadow-md transition duration-300 group-hover:scale-105">
          <path d="M18 60 C18 96, 102 96, 102 60 Z" fill="#FFFFFF" />
          <ellipse cx="60" cy="60" rx="42" ry="14" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="2" />
          <ellipse cx="60" cy="58" rx="32" ry="9" fill={modelColor} opacity="0.9" />
          <path d="M36 56 Q60 40 84 56" fill="none" stroke="#FDE047" strokeWidth="6" strokeLinecap="round" />
          <path d="M40 61 Q60 47 80 61" fill="none" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="60" cy="48" rx="6" ry="3.5" fill="#16A34A" transform="rotate(-15 60 48)" />
        </svg>
      )}

      {modelType === 'bowl' && (
        <svg viewBox="0 0 120 120" className="h-28 w-28 drop-shadow-md transition duration-300 group-hover:scale-105">
          <path d="M20 58 C20 96, 100 96, 100 58 Z" fill="#FFFFFF" />
          <ellipse cx="60" cy="58" rx="40" ry="13" fill="#ECFDF5" />
          <circle cx="44" cy="52" r="10" fill="#22C55E" />
          <circle cx="62" cy="48" r="10" fill="#F97316" />
          <circle cx="76" cy="54" r="9" fill="#EF4444" />
          <circle cx="56" cy="60" r="8" fill="#EAB308" />
        </svg>
      )}

      {modelType === 'fries' && (
        <svg viewBox="0 0 120 120" className="h-28 w-28 drop-shadow-md transition duration-300 group-hover:scale-105">
          <rect x="40" y="24" width="8" height="44" rx="3" fill="#FBBF24" transform="rotate(-8 44 46)" />
          <rect x="52" y="20" width="8" height="48" rx="3" fill="#F59E0B" />
          <rect x="64" y="22" width="8" height="46" rx="3" fill="#FBBF24" transform="rotate(7 68 45)" />
          <rect x="74" y="28" width="8" height="40" rx="3" fill="#FCD34D" transform="rotate(14 78 48)" />
          <path d="M32 54 L88 54 L80 96 L40 96 Z" fill="#1F1A17" />
          <circle cx="60" cy="75" r="8" fill="#E85D2A" />
        </svg>
      )}

      {modelType === 'drink' && (
        <svg viewBox="0 0 120 120" className="h-28 w-28 drop-shadow-md transition duration-300 group-hover:scale-105">
          <line x1="68" y1="18" x2="58" y2="62" stroke="#1F1A17" strokeWidth="4" strokeLinecap="round" />
          <path d="M38 34 L82 34 L74 98 L46 98 Z" fill="#FFFFFF" opacity="0.65" />
          <path d="M41 48 L79 48 L73 95 L47 95 Z" fill={modelColor} opacity="0.85" />
          <rect x="48" y="42" width="11" height="11" rx="2" fill="#E0F2FE" opacity="0.85" transform="rotate(12 53 47)" />
          <rect x="61" y="44" width="10" height="10" rx="2" fill="#E0F2FE" opacity="0.85" transform="rotate(-10 66 49)" />
          <ellipse cx="44" cy="34" rx="7" ry="4" fill="#16A34A" transform="rotate(-20 44 34)" />
        </svg>
      )}

      {modelType === 'dessert' && (
        <svg viewBox="0 0 120 120" className="h-28 w-28 drop-shadow-md transition duration-300 group-hover:scale-105">
          <rect x="34" y="34" width="52" height="58" rx="12" fill="#FFFFFF" opacity="0.7" />
          <rect x="37" y="68" width="46" height="20" rx="6" fill="#78350F" />
          <rect x="37" y="46" width="46" height="22" rx="4" fill="#FFFBEB" />
          <rect x="37" y="38" width="46" height="10" rx="5" fill="#451A03" />
          <circle cx="60" cy="33" r="5" fill="#DC2626" />
        </svg>
      )}
    </div>
  );
}
