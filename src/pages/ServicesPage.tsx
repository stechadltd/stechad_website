import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/stechadData';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { ServiceCard3D } from '../components/ServiceCard3D';
import { useScroll3D } from '../hooks/useScroll3D';

type ServiceFilter = 'all' | 'infrastructure' | 'support' | 'security';

const FILTER_MAP: Record<ServiceFilter, string[]> = {
  all: SERVICES.map((s) => s.slug),
  infrastructure: [
    'infrastructure-management',
    'cloud-computing',
    'network-engineering',
    'data-center-experienced-engineers',
    'cable-and-configuration-of-network-devices',
    'backup-and-recovery',
  ],
  support: [
    'technical-support',
    'it-staffing-out-staffing',
    'euc',
    'desktop-support',
    'it-procurement',
  ],
  security: ['cybersecurity-services', 'it-consulting', 'project-management', 'emerging-technologies'],
};

export const ServicesPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<ServiceFilter>('all');
  useScroll3D(pageRef, [filter]);

  const filteredServices = useMemo(
    () => SERVICES.filter((s) => FILTER_MAP[filter].includes(s.slug)),
    [filter]
  );

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Services – Stechad"
        description="Explore Stechad IT services including Infrastructure Management, Cybersecurity, Cloud Computing, IT Staffing, Network Engineering, and Desktop Support."
      />

      <PageHero
        kicker="Our Services"
        title="We Provide I.T. Solutions To Businesses Across the Globe"
        subtitle="Unlocking Excellence: Our IT outsourcing services specialize in IT Managed Proactive Services, IT Staffing/Outstaffing, and IT Procurement."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      {/* Intro + Filter */}
      <section className="reveal-3d bg-white/80 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#16181D] md:text-3xl">
                Driving Business Success with Our I.T. Solutions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
                A strategic blend for seamless, proactive management, skilled workforce augmentation, and efficient IT
                resource acquisition. Select any of our core practices below to inspect deliverables and SLAs.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1">
              {(
                [
                  { id: 'all', label: 'All Services' },
                  { id: 'infrastructure', label: 'Infrastructure & Cloud' },
                  { id: 'support', label: 'Support & Staffing' },
                  { id: 'security', label: 'Security & Strategy' },
                ] as { id: ServiceFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                    filter === tab.id
                      ? 'bg-[#8C0000] text-white shadow-sm'
                      : 'text-slate-700 hover:text-[#8C0000]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Service Cards Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredServices.map((srv) => (
              <ServiceCard3D key={srv.slug} service={srv} variant="crimson" ctaLabel="Read More" />
            ))}
          </div>
        </div>
      </section>

      {/* What Are Your I.T. Goals? */}
      <section className="reveal-3d bg-[#8C0000]/92 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-rose-200 uppercase">What Are Your I.T. Goals?</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">
            We Are Here To Help You Accomplish Them
          </h2>
          <p className="mt-3 text-sm text-rose-100/90">Your business needs an edge, and that&apos;s where we come in.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              to="/consultation"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-bold text-[#8C0000] hover:bg-rose-50"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="reveal-3d bg-slate-50/82 py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-wider text-[#8C0000] uppercase">Why Choose Us</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#16181D] md:text-3xl">
            We Understand Your Unique Needs And Our Industry Experts Are Ready To Serve You
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Stechad has proven experience across Europe and Africa in building and meeting client expectations. Our
            industry experts combine deep hands-on engineering with responsive account management.
          </p>
        </div>
      </section>
    </div>
  );
};
