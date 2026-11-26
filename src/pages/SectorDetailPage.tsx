import React, { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES, SECTORS } from '../data/stechadData';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { TiltCard3D } from '../components/TiltCard3D';
import { useScroll3D } from '../hooks/useScroll3D';

interface SectorDetailPageProps {
  explicitSlug?: string;
}

export const SectorDetailPage: React.FC<SectorDetailPageProps> = ({ explicitSlug }) => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const params = useParams<{ slug: string }>();
  const slug = explicitSlug || params.slug;
  const sector = SECTORS.find((s) => s.slug === slug);

  useScroll3D(pageRef, [slug]);

  if (!sector) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <SeoHead title="Sector Not Found – Stechad" description="Explore Stechad IT sectors." />
        <h1 className="font-display text-3xl font-bold text-[#16181D]">Sector Not Found</h1>
        <Link
          to="/it-sectors"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#8C0000] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All IT Sectors</span>
        </Link>
      </div>
    );
  }

  const linkedCase = CASE_STUDIES.find((c) => c.slug === sector.linkedCaseSlug);

  return (
    <div ref={pageRef}>
      <SeoHead title={`${sector.title} – IT Sector – Stechad`} description={sector.summary} />

      <PageHero
        kicker="IT Sector"
        title={sector.title}
        subtitle={sector.headline}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'IT Sectors', to: '/it-sectors' },
          { label: sector.title },
        ]}
      />

      <section className="reveal-3d bg-white/82 py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            {sector.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-slate-700">
                {p}
              </p>
            ))}

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/consultation"
                className="inline-flex items-center gap-2 rounded-md bg-[#8C0000] px-6 py-3 text-sm font-semibold text-white hover:bg-[#6E0000]"
              >
                <span>Schedule Sector Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/it-sectors"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-700 hover:border-[#8C0000] hover:text-[#8C0000]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>All IT Sectors</span>
              </Link>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <TiltCard3D
              intensity={7}
              glareColor="rgba(140, 0, 0, 0.06)"
              className="rounded-xl border border-slate-200 bg-slate-50/92 p-6 shadow-sm"
            >
              <div>
                <h2 className="font-display text-sm font-bold tracking-wide text-[#8C0000] uppercase">
                  Sector Focus Areas
                </h2>
                <ul className="mt-4 space-y-3">
                  {sector.focusAreas.map((fa) => (
                    <li key={fa} className="flex items-center gap-2.5 text-sm font-medium text-[#16181D]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8C0000]" />
                      <span>{fa}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard3D>

            {linkedCase && (
              <div>
                <TiltCard3D
                  intensity={9}
                  glareColor="rgba(255, 255, 255, 0.16)"
                  className="rounded-xl bg-[#8C0000]/96 p-6 text-white shadow-xl"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-rose-200 uppercase">Related Case Study</p>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">{linkedCase.headline}</h3>
                    <p className="mt-2 text-xs text-rose-100">{linkedCase.clientBackground}</p>
                    <Link
                      to={`/case-studies/${linkedCase.slug}`}
                      className="mt-5 inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-xs font-bold text-[#8C0000] hover:bg-rose-50"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </TiltCard3D>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
