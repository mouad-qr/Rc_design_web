import { useState } from 'react';
import { Printer } from 'lucide-react';
import type { PrintProduct } from '../utils/printCatalog';

interface ProductVisualProps {
  product: PrintProduct;
}

export function ProductVisual({ product }: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (product.imageSrc && !imgError) {
    return (
      <img
        src={product.imageSrc}
        alt={product.imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
      />
    );
  }

  if (product.mockupVariant === 'depliant') {
    return (
      <div
        role="img"
        aria-label={product.imageAlt}
        className="w-full h-full bg-[#F5F6F8] flex items-center justify-center p-5 transition-transform duration-300 ease-out group-hover:scale-[1.04]"
      >
        <svg viewBox="0 0 280 200" className="w-full h-full max-w-[240px]" fill="none">
          <rect x="20" y="28" width="76" height="144" rx="2" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
          <polygon points="96,28 176,18 176,162 96,172" fill="#F5F6F8" stroke="#D1D5DB" strokeWidth="1.5" />
          <polygon points="176,18 256,32 256,176 176,162" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
          {/* Left panel print blocks */}
          <rect x="32" y="44" width="52" height="28" rx="2" fill="#18191B" />
          <rect x="32" y="82" width="52" height="5" rx="1" fill="#D91E2A" />
          <rect x="32" y="95" width="44" height="4" rx="1" fill="#4A4D52" />
          <rect x="32" y="105" width="48" height="4" rx="1" fill="#D1D5DB" />
          <rect x="32" y="115" width="38" height="4" rx="1" fill="#D1D5DB" />
          {/* Middle panel geometric motif */}
          <rect x="110" y="38" width="52" height="54" rx="2" fill="#F3F4F6" />
          <polygon points="122,78 136,50 150,78" fill="#4A4D52" />
          <rect x="110" y="102" width="48" height="5" rx="1" fill="#18191B" />
          <rect x="110" y="114" width="42" height="4" rx="1" fill="#52565C" />
          <rect x="110" y="124" width="46" height="4" rx="1" fill="#D1D5DB" />
          {/* Right panel Signal Red accent */}
          <rect x="190" y="44" width="52" height="40" rx="2" fill="#FEF2F2" />
          <rect x="198" y="56" width="36" height="16" rx="1.5" fill="#D91E2A" />
          <rect x="190" y="96" width="46" height="5" rx="1" fill="#18191B" />
          <rect x="190" y="108" width="50" height="4" rx="1" fill="#4A4D52" />
          <rect x="190" y="118" width="38" height="4" rx="1" fill="#D1D5DB" />
          {/* Fold guide marks */}
          <line x1="96" y1="16" x2="96" y2="24" stroke="#D91E2A" strokeWidth="1.5" strokeDasharray="2 2" />
          <line x1="176" y1="8" x2="176" y2="16" stroke="#4A4D52" strokeWidth="1.5" strokeDasharray="2 2" />
        </svg>
      </div>
    );
  }

  if (product.mockupVariant === 'calendrier') {
    return (
      <div
        role="img"
        aria-label={product.imageAlt}
        className="w-full h-full bg-[#F5F6F8] flex items-center justify-center p-5 transition-transform duration-300 ease-out group-hover:scale-[1.04]"
      >
        <svg viewBox="0 0 280 200" className="w-full h-full max-w-[240px]" fill="none">
          {/* Agenda behind */}
          <rect x="148" y="24" width="104" height="148" rx="4" fill="#18191B" />
          <rect x="158" y="24" width="4" height="148" fill="#4A4D52" />
          <rect x="172" y="48" width="56" height="6" rx="1" fill="#D91E2A" />
          <rect x="172" y="62" width="42" height="4" rx="1" fill="#9CA3AF" />
          <rect x="236" y="72" width="10" height="56" rx="2" fill="#4A4D52" />
          {/* Desk spiral calendar in front */}
          <polygon points="34,166 164,166 154,178 44,178" fill="#D1D5DB" />
          <rect x="28" y="42" width="142" height="124" rx="3" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
          <rect x="28" y="42" width="142" height="32" rx="3" fill="#D91E2A" />
          {/* Spiral rings */}
          <rect x="44" y="34" width="5" height="16" rx="2.5" fill="#4A4D52" />
          <rect x="68" y="34" width="5" height="16" rx="2.5" fill="#4A4D52" />
          <rect x="92" y="34" width="5" height="16" rx="2.5" fill="#4A4D52" />
          <rect x="116" y="34" width="5" height="16" rx="2.5" fill="#4A4D52" />
          <rect x="140" y="34" width="5" height="16" rx="2.5" fill="#4A4D52" />
          {/* Calendar grid cells */}
          <rect x="40" y="86" width="16" height="12" rx="1" fill="#F5F6F8" />
          <rect x="62" y="86" width="16" height="12" rx="1" fill="#F5F6F8" />
          <rect x="84" y="86" width="16" height="12" rx="1" fill="#E5E7EB" />
          <rect x="106" y="86" width="16" height="12" rx="1" fill="#F5F6F8" />
          <rect x="128" y="86" width="16" height="12" rx="1" fill="#F5F6F8" />
          <rect x="40" y="106" width="16" height="12" rx="1" fill="#F5F6F8" />
          <rect x="62" y="106" width="16" height="12" rx="1" fill="#FEE2E2" />
          <rect x="84" y="106" width="16" height="12" rx="1" fill="#F5F6F8" />
          <rect x="106" y="106" width="16" height="12" rx="1" fill="#F5F6F8" />
          <rect x="128" y="106" width="16" height="12" rx="1" fill="#F5F6F8" />
          <rect x="40" y="126" width="16" height="12" rx="1" fill="#F5F6F8" />
          <rect x="62" y="126" width="16" height="12" rx="1" fill="#F5F6F8" />
          <rect x="84" y="126" width="16" height="12" rx="1" fill="#F5F6F8" />
          <rect x="106" y="126" width="16" height="12" rx="1" fill="#4A4D52" />
          <rect x="128" y="126" width="16" height="12" rx="1" fill="#F5F6F8" />
        </svg>
      </div>
    );
  }

  if (product.mockupVariant === 'boite') {
    return (
      <div
        role="img"
        aria-label={product.imageAlt}
        className="w-full h-full bg-[#F5F6F8] flex items-center justify-center p-5 transition-transform duration-300 ease-out group-hover:scale-[1.04]"
      >
        <svg viewBox="0 0 280 200" className="w-full h-full max-w-[240px]" fill="none">
          {/* Technical dieline blueprint in background */}
          <rect x="26" y="34" width="90" height="126" stroke="#4A4D52" strokeWidth="1.2" strokeDasharray="4 3" />
          <rect x="48" y="18" width="46" height="16" stroke="#D91E2A" strokeWidth="1.2" strokeDasharray="3 2" />
          <rect x="48" y="160" width="46" height="16" stroke="#D91E2A" strokeWidth="1.2" strokeDasharray="3 2" />
          {/* Assembled isometric packaging box */}
          <polygon points="108,68 182,42 246,68 172,96" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
          <polygon points="108,68 172,96 172,168 108,140" fill="#F5F6F8" stroke="#D1D5DB" strokeWidth="1.5" />
          <polygon points="172,96 246,68 246,140 172,168" fill="#18191B" />
          {/* Brand band on box */}
          <polygon points="108,104 172,132 172,146 108,118" fill="#D91E2A" />
          <polygon points="172,132 246,104 246,118 172,146" fill="#C81924" />
          {/* Crop marks */}
          <path d="M20 28H28M24 24V32" stroke="#18191B" strokeWidth="1.2" />
          <path d="M250 172H258M254 168V176" stroke="#18191B" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={product.imageAlt}
      className="w-full h-full bg-[#F5F6F8] flex flex-col items-center justify-center p-6 text-center"
    >
      <Printer className="w-8 h-8 text-[var(--rc-charcoal)] mb-2" aria-hidden="true" />
      <span className="font-display text-sm font-bold text-[var(--rc-carbon)]">{product.name}</span>
    </div>
  );
}
