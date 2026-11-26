import React, { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/stechadData';
import { AssetImage } from '../components/AssetImage';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { TiltCard3D } from '../components/TiltCard3D';
import { useScroll3D } from '../hooks/useScroll3D';

interface ServiceDetailPageProps {
  explicitSlug?: string;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ explicitSlug }) => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const params = useParams<{ slug: string }>();
  const slug = explicitSlug || params.slug;
  const service = SERVICES.find((s) => s.slug === slug);

  useScroll3D(pageRef, [slug]);

  if (!service) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <SeoHead title="Service Not Found – Stechad" description="Explore Stechad IT services." />
        <h1 className="font-display text-3xl font-bold text-[#16181D]">Service Not Found</h1>
        <p className="mt-3 text-slate-600">The requested service page could not be located.</p>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#8C0000] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Click To See All Services</span>
        </Link>
      </div>
    );
  }

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <div ref={pageRef}>
      <SeoHead title={`${service.title} – Services – Stechad`} description={service.summary} />

      <PageHero
        kicker="Our Services"
        title={service.title}
        subtitle={service.tagline}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
      />

      <section className="reveal-3d bg-white/82 py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-lg font-medium leading-relaxed text-[#16181D]">{service.leadParagraph}</p>

            <h2 className="mt-8 font-display text-xl font-bold text-[#16181D]">What We Handle End-to-End</h2>
            <div className="mt-4 space-y-4">
              {service.capabilities.map((cap) => (
                <TiltCard3D
                  key={cap.title}
                  intensity={6}
                  glareColor="rgba(140, 0, 0, 0.06)"
                  className="rounded-xl border border-slate-200 bg-slate-50/92 p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8C0000]" />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#16181D]">{cap.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{cap.description}</p>
                    </div>
                  </div>
                </TiltCard3D>
              ))}
            </div>

            <p className="mt-7 text-base font-medium leading-relaxed text-slate-700">{service.closingStatement}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/consultation"
                className="inline-flex items-center gap-2 rounded-md bg-[#8C0000] px-6 py-3 text-sm font-semibold text-white hover:bg-[#6E0000]"
              >
                <span>Request This Service</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-700 hover:border-[#8C0000] hover:text-[#8C0000]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Click To See All Services</span>
              </Link>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="parallax-3d">
              <TiltCard3D intensity={9} className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
                <AssetImage
                  src="/assets/stechad/Image-for-web-4b.png"
                  alt={`${service.title} delivered by Stechad engineers`}
                  width={750}
                  height={843}
                  className="h-64 w-full object-cover"
                  fallbackTitle={service.title}
                />
              </TiltCard3D>
            </div>

            <TiltCard3D
              intensity={7}
              glareColor="rgba(140, 0, 0, 0.07)"
              className="rounded-xl border border-slate-200 bg-slate-50/92 p-6 shadow-sm"
            >
              <div>
                <h3 className="font-display text-sm font-bold tracking-wide text-[#8C0000] uppercase">
                  Delivery &amp; SLA Posture
                </h3>
                <p className="mt-2 font-display text-lg font-bold text-[#16181D]">{service.slaHighlight}</p>
                <div className="mt-4 space-y-2 border-t border-slate-200 pt-4">
                  {service.deliveryModels.map((dm) => (
                    <div key={dm} className="flex items-center gap-2 text-sm text-slate-700">
                      <span className="text-[#8C0000]" aria-hidden="true">
                        •
                      </span>
                      <span>{dm}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="reveal-3d border-t border-slate-200 bg-slate-50/82 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#16181D]">Other Stechad Services</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((rel) => (
              <TiltCard3D
                key={rel.slug}
                intensity={9}
                glareColor="rgba(140, 0, 0, 0.08)"
                className="rounded-xl border border-slate-200 bg-white/95 p-5 shadow-sm transition-[border-color,box-shadow,transform] hover:border-[#8C0000] hover:shadow-lg"
              >
                <Link to={`/services/${rel.slug}`} className="block">
                  <h3 className="font-display text-base font-bold text-[#16181D]">{rel.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">{rel.summary}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#8C0000]">
                    View Service <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
