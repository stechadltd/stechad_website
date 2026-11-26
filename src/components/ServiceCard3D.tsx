import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Server,
  Headphones,
  ShieldCheck,
  Users,
  Compass,
  ClipboardCheck,
  Cloud,
  Monitor,
  Network,
  PackageCheck,
  Laptop,
  Cpu,
  Database,
  HardDriveDownload,
  Cable,
  ArrowRight,
} from 'lucide-react';
import type { ServiceItem } from '../data/stechadData';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Server,
  Headphones,
  ShieldCheck,
  Users,
  Compass,
  ClipboardCheck,
  Cloud,
  Monitor,
  Network,
  PackageCheck,
  Laptop,
  Cpu,
  Database,
  HardDriveDownload,
  Cable,
};

interface ServiceCard3DProps {
  service: ServiceItem;
  variant?: 'crimson' | 'light';
  ctaLabel?: string;
}

export const ServiceCard3D: React.FC<ServiceCard3DProps> = ({
  service,
  variant = 'crimson',
  ctaLabel = 'Read More',
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [glare, setGlare] = useState({ gx: 50, gy: 50, active: false });
  const Icon = ICON_MAP[service.iconName] || Server;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setGlare({
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const resetGlare = () => setGlare({ gx: 50, gy: 50, active: false });

  const isCrimson = variant === 'crimson';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={resetGlare}
      className={`group relative flex h-full flex-col justify-between rounded-xl p-6 transition-[transform,box-shadow,background-color,border-color] duration-200 ease-out hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${
        isCrimson
          ? 'border border-white/15 bg-[#8C0000] text-white shadow-md hover:bg-[#7A0000] hover:shadow-2xl'
          : 'border border-slate-200 bg-white/92 text-[#16181D] shadow-sm hover:border-[#8C0000]/35 hover:shadow-xl'
      }`}
    >
      {/* Dynamic Specular Light Glint */}
      <div
        aria-hidden="true"
        style={{
          background: isCrimson
            ? `radial-gradient(circle at ${glare.gx}% ${glare.gy}%, rgba(255,255,255,0.22), transparent 62%)`
            : `radial-gradient(circle at ${glare.gx}% ${glare.gy}%, rgba(140,0,0,0.09), transparent 62%)`,
          opacity: glare.active ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-200"
      />

      <div>
        <div
          className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg shadow-sm ${
            isCrimson ? 'bg-white/15 text-white' : 'bg-[#8C0000]/10 text-[#8C0000]'
          }`}
        >
          <Icon className="h-6 w-6" />
        </div>
        <h3 className={`font-display text-lg font-bold tracking-tight ${isCrimson ? 'text-white' : 'text-[#16181D]'}`}>
          {service.title}
        </h3>
        <p className={`mt-2.5 text-sm leading-relaxed ${isCrimson ? 'text-rose-100/85' : 'text-slate-600'}`}>
          {service.summary}
        </p>
      </div>

      <div className="mt-6 pt-2">
        <Link
          to={`/services/${service.slug}`}
          className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-md px-4 py-2 text-xs font-semibold shadow-sm transition-colors ${
            isCrimson
              ? 'bg-white text-[#8C0000] hover:bg-rose-50'
              : 'bg-[#8C0000] text-white hover:bg-[#6E0000]'
          }`}
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
};
