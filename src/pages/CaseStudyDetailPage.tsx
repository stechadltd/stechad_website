import React, { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { CASE_STUDIES } from '../data/stechadData';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { TiltCard3D } from '../components/TiltCard3D';
import { useScroll3D } from '../hooks/useScroll3D';

interface CaseStudyDetailPageProps {
  explicitSlug?: string;
}

export const CaseStudyDetailPage: React.FC<CaseStudyDetailPageProps> = ({ explicitSlug }) => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const params = useParams<{ slug: string }>();
  const slug = explicitSlug || params.slug;
  const cs = CASE_STUDIES.find((item) => item.slug === slug);

  useScroll3D(pageRef, [slug]);

  if (!cs) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <SeoHead title="Case Study Not Found – Stechad" description="Explore Stechad case studies." />
        <h1 className="font-display text-3xl font-bold text-[#16181D]">Case Study Not Found</h1>
        <Link
          to="/case-studies"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#8C0000] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Case Studies</span>
        </Link>
      </div>
    );
  }

  return (
    <div ref={pageRef}>
      <SeoHead title={`${cs.sectorTitle} Case Study – Stechad`} description={cs.challenge.slice(0, 150)} />

      <PageHero
        kicker="Case Studies"
        title={cs.headline}
        subtitle={cs.clientBackground}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Case Studies', to: '/case-studies' },
          { label: cs.sectorTitle },
        ]}
      />

      <section className="reveal-3d bg-white/82 py-16">
        <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-xs font-bold tracking-wider text-[#8C0000] uppercase">
              Client Background
            </h2>
            <p className="mt-2 text-lg font-semibold text-[#16181D]">{cs.clientBackground}</p>
          </div>

          <div className="border-t border-slate-200 pt-8">
            <h2 className="font-display text-2xl font-bold text-[#8C0000]">THE CHALLENGE</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">{cs.challenge}</p>
          </div>

          <div className="border-t border-slate-200 pt-8">
            <h2 className="font-display text-2xl font-bold text-[#8C0000]">THE STECHAD SOLUTION</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">{cs.solution}</p>
          </div>
        </div>
      </section>

      {/* THE OUTCOME BANNER */}
      <section className="reveal-3d bg-[#8C0000]/92 py-16 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
            THE OUTCOME
          </h2>

          <div className="mt-10 grid gap-8 text-center sm:grid-cols-3">
            {cs.metrics.map((m) => (
              <TiltCard3D
                key={m.label}
                intensity={10}
                glareColor="rgba(255, 255, 255, 0.16)"
                className="rounded-xl border border-white/20 bg-white/10 p-6 shadow-lg"
              >
                <div>
                  <div className="font-display text-4xl font-extrabold tabular-nums text-white">{m.value}</div>
                  <p className="mt-2 text-sm text-rose-100/90">{m.label}</p>
                </div>
              </TiltCard3D>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-3xl text-center">
            <Quote className="mx-auto mb-3 h-7 w-7 text-rose-200/70" />
            <blockquote className="font-display text-lg font-medium leading-relaxed text-white md:text-xl">
              &ldquo;{cs.quote}&rdquo;
            </blockquote>
            <p className="mt-4 text-sm font-semibold text-rose-200">
              {cs.quoteAuthor} · {cs.quoteRole}
            </p>
          </div>
        </div>
      </section>

      <section className="reveal-3d bg-slate-50/82 py-12">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white/95 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-[#8C0000] hover:text-[#8C0000]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Case Studies</span>
          </Link>

          <Link
            to="/consultation"
            className="inline-flex items-center gap-2 rounded-md bg-[#8C0000] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#6E0000]"
          >
            <span>Discuss a Similar Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
