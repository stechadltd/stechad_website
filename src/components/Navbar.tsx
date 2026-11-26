import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { CASE_STUDIES, SECTORS, SERVICES } from '../data/stechadData';
import { AssetImage } from './AssetImage';

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState<'services' | 'sectors' | 'cases' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<'services' | 'sectors' | 'cases' | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onOutsideClick);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  const isActive = (prefix: string) =>
    prefix === '/' ? pathname === '/' : pathname === prefix || pathname.startsWith(prefix + '/');

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#8C0000]/96 text-white shadow-sm"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single Clean Brand Mark */}
        <Link to="/" className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white">
          <AssetImage
            src="/assets/stechad/Logo-white-300x115.png"
            alt="Stechad"
            eager
            priority
            width={300}
            height={115}
            className="h-9 w-auto object-contain"
            fallbackTitle="STECHAD"
          />
        </Link>

        {/* Zone 2: Single-Line Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:gap-5 lg:flex">
          <Link
            to="/"
            className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors hover:text-rose-200 ${
              isActive('/') ? 'text-white underline underline-offset-8 decoration-2' : 'text-white/90'
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors hover:text-rose-200 ${
              isActive('/about') ? 'text-white underline underline-offset-8 decoration-2' : 'text-white/90'
            }`}
          >
            About
          </Link>

          {/* Services Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('services')}
            onMouseLeave={() => setOpenMenu((m) => (m === 'services' ? null : m))}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/services"
                className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors hover:text-rose-200 ${
                  isActive('/services') ? 'text-white underline underline-offset-8 decoration-2' : 'text-white/90'
                }`}
              >
                Services
              </Link>
              <button
                type="button"
                aria-expanded={openMenu === 'services'}
                aria-label="Toggle Services menu"
                onClick={() => setOpenMenu((m) => (m === 'services' ? null : 'services'))}
                className="p-0.5 text-white/80 hover:text-white"
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>
            {openMenu === 'services' && (
              <div className="absolute left-1/2 top-full w-[620px] -translate-x-1/2 pt-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5 text-[#16181D] shadow-2xl">
                  <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <span className="font-display text-xs font-bold tracking-wide text-[#8C0000] uppercase">
                      All IT Services
                    </span>
                    <Link
                      to="/services"
                      className="text-xs font-semibold text-[#8C0000] hover:underline"
                    >
                      View Services Overview →
                    </Link>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {SERVICES.map((srv) => (
                      <Link
                        key={srv.slug}
                        to={`/services/${srv.slug}`}
                        className="rounded-lg px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-rose-50 hover:text-[#8C0000]"
                      >
                        {srv.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* IT Sectors Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('sectors')}
            onMouseLeave={() => setOpenMenu((m) => (m === 'sectors' ? null : m))}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/it-sectors"
                className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors hover:text-rose-200 ${
                  isActive('/it-sectors') ? 'text-white underline underline-offset-8 decoration-2' : 'text-white/90'
                }`}
              >
                IT Sectors
              </Link>
              <button
                type="button"
                aria-expanded={openMenu === 'sectors'}
                aria-label="Toggle IT Sectors menu"
                onClick={() => setOpenMenu((m) => (m === 'sectors' ? null : 'sectors'))}
                className="p-0.5 text-white/80 hover:text-white"
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>
            {openMenu === 'sectors' && (
              <div className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-2">
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-[#16181D] shadow-2xl">
                  <div className="mb-2.5 flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="font-display text-xs font-bold tracking-wide text-[#8C0000] uppercase">
                      Industry Verticals
                    </span>
                    <Link to="/it-sectors" className="text-xs font-semibold text-[#8C0000] hover:underline">
                      Explore All →
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {SECTORS.map((sec) => (
                      <Link
                        key={sec.slug}
                        to={`/it-sectors/${sec.slug}`}
                        className="rounded-lg px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-rose-50 hover:text-[#8C0000]"
                      >
                        {sec.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Case Studies Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('cases')}
            onMouseLeave={() => setOpenMenu((m) => (m === 'cases' ? null : m))}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/case-studies"
                className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors hover:text-rose-200 ${
                  isActive('/case-studies') ? 'text-white underline underline-offset-8 decoration-2' : 'text-white/90'
                }`}
              >
                Case Studies
              </Link>
              <button
                type="button"
                aria-expanded={openMenu === 'cases'}
                aria-label="Toggle Case Studies menu"
                onClick={() => setOpenMenu((m) => (m === 'cases' ? null : 'cases'))}
                className="p-0.5 text-white/80 hover:text-white"
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>
            {openMenu === 'cases' && (
              <div className="absolute left-1/2 top-full w-[380px] -translate-x-1/2 pt-2">
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-[#16181D] shadow-2xl">
                  <div className="mb-2.5 flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="font-display text-xs font-bold tracking-wide text-[#8C0000] uppercase">
                      Client Case Studies
                    </span>
                    <Link to="/case-studies" className="text-xs font-semibold text-[#8C0000] hover:underline">
                      All Case Studies →
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 gap-1">
                    {CASE_STUDIES.map((cs) => (
                      <Link
                        key={cs.slug}
                        to={`/case-studies/${cs.slug}`}
                        className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-rose-50 hover:text-[#8C0000]"
                      >
                        <span>{cs.sectorTitle}</span>
                        <span className="text-[11px] text-slate-400">{cs.location.split(',')[0]}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/careers"
            className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors hover:text-rose-200 ${
              isActive('/careers') || isActive('/join-us')
                ? 'text-white underline underline-offset-8 decoration-2'
                : 'text-white/90'
            }`}
          >
            Careers
          </Link>
          <Link
            to="/sales"
            className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors hover:text-rose-200 ${
              isActive('/sales') ? 'text-white underline underline-offset-8 decoration-2' : 'text-white/90'
            }`}
          >
            Sales
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action & Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden whitespace-nowrap shrink-0 rounded-md bg-white px-4 py-2 text-xs font-semibold text-[#8C0000] transition-colors hover:bg-rose-50 sm:inline-flex"
          >
            Contact
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 text-white hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[82vh] overflow-y-auto border-t border-white/15 bg-[#700000] px-4 py-4 lg:hidden">
          <div className="space-y-1">
            <Link to="/" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10">
              Home
            </Link>
            <Link to="/about" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10">
              About
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileSection((s) => (s === 'services' ? null : 'services'))}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10"
              >
                <span>Services</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${mobileSection === 'services' ? 'rotate-180' : ''}`} />
              </button>
              {mobileSection === 'services' && (
                <div className="ml-3 mt-1 space-y-1 border-l border-white/20 pl-3">
                  <Link to="/services" className="block py-1.5 text-xs font-semibold text-rose-200">
                    All Services Overview
                  </Link>
                  {SERVICES.map((srv) => (
                    <Link key={srv.slug} to={`/services/${srv.slug}`} className="block py-1 text-xs text-white/85">
                      {srv.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setMobileSection((s) => (s === 'sectors' ? null : 'sectors'))}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10"
              >
                <span>IT Sectors</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${mobileSection === 'sectors' ? 'rotate-180' : ''}`} />
              </button>
              {mobileSection === 'sectors' && (
                <div className="ml-3 mt-1 space-y-1 border-l border-white/20 pl-3">
                  <Link to="/it-sectors" className="block py-1.5 text-xs font-semibold text-rose-200">
                    All IT Sectors
                  </Link>
                  {SECTORS.map((sec) => (
                    <Link key={sec.slug} to={`/it-sectors/${sec.slug}`} className="block py-1 text-xs text-white/85">
                      {sec.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setMobileSection((s) => (s === 'cases' ? null : 'cases'))}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10"
              >
                <span>Case Studies (9)</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${mobileSection === 'cases' ? 'rotate-180' : ''}`} />
              </button>
              {mobileSection === 'cases' && (
                <div className="ml-3 mt-1 space-y-1 border-l border-white/20 pl-3">
                  <Link to="/case-studies" className="block py-1.5 text-xs font-semibold text-rose-200">
                    All Case Studies
                  </Link>
                  {CASE_STUDIES.map((cs) => (
                    <Link key={cs.slug} to={`/case-studies/${cs.slug}`} className="block py-1 text-xs text-white/85">
                      {cs.sectorTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/careers" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10">
              Careers
            </Link>
            <Link to="/sales" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10">
              Sales
            </Link>
            <Link to="/consultation" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10">
              Free IT Consultation
            </Link>
            <Link
              to="/contact"
              className="mt-2 block rounded-lg bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#8C0000]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
