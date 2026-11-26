import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Landmark,
  RadioTower,
  Flame,
  Building2,
  HeartPulse,
  Briefcase,
  GraduationCap,
  HandHeart,
  ShoppingBag,
} from 'lucide-react';
import { SECTORS } from '../data/stechadData';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { TiltCard3D } from '../components/TiltCard3D';
import { useScroll3D } from '../hooks/useScroll3D';

const SECTOR_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Landmark,
  RadioTower,
  Flame,
  Building2,
  HeartPulse,
  Briefcase,
  GraduationCap,
  HandHeart,
  ShoppingBag,
};

export const SectorsPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScroll3D(pageRef);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="IT Sectors – Stechad"
        description="Driving digital transformation across specialized industries: Financial Services, Telecoms & ISPs, Oil & Gas, Government, Healthcare, Professional Services, Education, Charities, and Retail."
      />

      <PageHero
        kicker="IT Sectors"
        title="Driving Digital Transformation Across Industries"
        subtitle="Unlocking Excellence: Every industry has its own challenges — we understand them. Our expertise spans multiple sectors, delivering smart, scalable, and secure solutions."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'IT Sectors' }]}
      />

      <section className="reveal-3d bg-white/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="font-display text-2xl font-bold text-[#16181D] md:text-3xl">Explore Industries</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Select an industry vertical to view sector-specific engineering support, compliance standards, and related
              case outcomes.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((sec) => {
              const Icon = SECTOR_ICONS[sec.iconName] || Building2;
              return (
                <TiltCard3D
                  key={sec.slug}
                  intensity={10}
                  className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#8C0000] p-6 text-white shadow-md hover:shadow-2xl"
                >
                  <div>
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/15 text-white shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">{sec.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-rose-100/90">{sec.summary}</p>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      to={`/it-sectors/${sec.slug}`}
                      className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-xs font-bold text-[#8C0000] shadow-sm hover:bg-rose-50"
                    >
                      <span>See More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </TiltCard3D>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#8C0000] py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-rose-200 uppercase">What Are Your I.T. Goals?</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">
            We Are Here To Help You Accomplish Them
          </h2>
          <p className="mt-3 text-sm text-rose-100/90">Your business needs an edge, and that&apos;s where we come in.</p>
          <div className="mt-7">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-bold text-[#8C0000] hover:bg-rose-50"
            >
              <span>Speak With a Sector Specialist</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
