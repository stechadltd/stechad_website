import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/stechadData';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { TiltCard3D } from '../components/TiltCard3D';
import { useScroll3D } from '../hooks/useScroll3D';

type RegionFilter = 'all' | 'europe' | 'uk' | 'africa';

export const CaseStudiesPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [region, setRegion] = useState<RegionFilter>('all');
  useScroll3D(pageRef, [region]);

  const filtered = useMemo(() => {
    if (region === 'all') return CASE_STUDIES;
    if (region === 'uk') return CASE_STUDIES.filter((c) => c.location.includes('United Kingdom'));
    if (region === 'africa') return CASE_STUDIES.filter((c) => c.location.includes('Nigeria'));
    return CASE_STUDIES.filter(
      (c) => !c.location.includes('United Kingdom') && !c.location.includes('Nigeria')
    );
  }, [region]);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Case Studies – Stechad"
        description="Explore Stechad's 9 verified enterprise IT case studies across Financial Services, Telecoms, Oil & Gas, Government, Healthcare, Legal, Education, NGOs, and Retail."
      />

      <PageHero
        kicker="Our Case Studies"
        title="CASE STUDIES"
        subtitle="Transforming Businesses Through Technology — measurable outcomes across Europe, the United Kingdom, and Africa."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Case Studies' }]}
      />

      <section className="reveal-3d bg-white/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#8C0000] uppercase">Our Case Studies</p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#16181D]">
                Transforming Businesses Through Technology.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1">
              {(
                [
                  { id: 'all', label: 'All Regions (9)' },
                  { id: 'europe', label: 'Mainland Europe' },
                  { id: 'uk', label: 'United Kingdom' },
                  { id: 'africa', label: 'Africa' },
                ] as { id: RegionFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRegion(tab.id)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                    region === tab.id ? 'bg-[#8C0000] text-white' : 'text-slate-700 hover:text-[#8C0000]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cs) => (
              <TiltCard3D
                key={cs.slug}
                intensity={10}
                className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#8C0000] p-6 text-white shadow-md hover:shadow-2xl"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-white">{cs.sectorTitle}</h3>

                  <div className="mt-4">
                    <p className="text-[11px] font-bold tracking-wider text-rose-200 uppercase">Client Background</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/90">{cs.clientBackground}</p>
                  </div>

                  <div className="mt-4">
                    <p className="text-[11px] font-bold tracking-wider text-rose-200 uppercase">The Challenge</p>
                    <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-rose-100/90">{cs.challenge}</p>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    to={`/case-studies/${cs.slug}`}
                    className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-xs font-bold text-[#8C0000] shadow-sm hover:bg-rose-50"
                  >
                    <span>See more...</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
