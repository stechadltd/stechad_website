import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeroProps {
  kicker: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; to?: string }[];
}

export const PageHero: React.FC<PageHeroProps> = ({ kicker, title, subtitle, breadcrumbs }) => {
  const [tilt, setTilt] = useState({ rx: -6, ry: -12 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -6 - py * 12, ry: -12 + px * 16 });
  };

  return (
    <section
      onMouseMove={handleMove}
      className="relative overflow-hidden bg-gradient-to-br from-[#630000]/95 via-[#8C0000]/92 to-[#2F0005]/95 py-16 text-white md:py-22"
    >
      {/* 3D Perspective Floor Architectural Lattice */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-16 h-64 opacity-25"
        style={{
          transform: 'perspective(650px) rotateX(64deg) scale(1.25)',
          transformOrigin: 'center bottom',
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-8">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-rose-200/90">
              {breadcrumbs.map((bc, idx) => (
                <React.Fragment key={bc.label}>
                  {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-rose-300/70" />}
                  {bc.to ? (
                    <Link to={bc.to} className="hover:text-white hover:underline">
                      {bc.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-white">{bc.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}

          <p className="text-xs font-semibold tracking-wider text-rose-200 uppercase">{kicker}</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
            {title}
          </h1>
          {subtitle && <p className="mt-4 max-w-2xl text-base leading-relaxed text-rose-100/90">{subtitle}</p>}
        </div>

        {/* Isometric 3D Stacked Infrastructure Monolith Accent */}
        <div aria-hidden="true" className="hidden justify-end lg:col-span-4 lg:flex">
          <div
            style={{
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transformStyle: 'preserve-3d',
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="relative h-44 w-56"
          >
            {[0, 1, 2].map((layer) => (
              <div
                key={layer}
                style={{
                  transform: `translateZ(${layer * 26}px) translateY(${-layer * 10}px)`,
                }}
                className="absolute inset-x-4 top-8 h-24 rounded-xl border border-white/25 bg-gradient-to-br from-white/15 to-[#4A0006]/70 p-4 shadow-2xl"
              >
                <div className="flex items-center justify-between">
                  <span className="h-1.5 w-10 rounded-full bg-white/60" />
                  <span className="h-2 w-2 rounded-full bg-amber-300/90" />
                </div>
                <div className="mt-3 space-y-1.5">
                  <div className="h-1 w-4/5 rounded-full bg-rose-200/35" />
                  <div className="h-1 w-2/3 rounded-full bg-rose-200/20" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
