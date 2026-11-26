import React, { useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Clock, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/stechadData';
import { AssetImage } from '../components/AssetImage';
import { ContactFormSection } from '../components/ContactFormSection';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { TiltCard3D } from '../components/TiltCard3D';
import { useScroll3D } from '../hooks/useScroll3D';

export const ContactPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScroll3D(pageRef);
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service') || undefined;

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Contact – Stechad"
        description="Contact Stechad's London headquarters or Abuja operations hub for 24/7 IT support, staffing, cybersecurity, and global infrastructure delivery."
      />

      <PageHero
        kicker="Global Operations & Inquiries"
        title="Contact Us"
        subtitle="Connect with our UK headquarters in Covent Garden, London or our African engineering hub in Gwarinpa, Abuja."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      {/* Offices & Coverage Map */}
      <section className="reveal-3d bg-[#FAF8F8]/82 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              {COMPANY_INFO.offices.map((office) => (
                <TiltCard3D
                  key={office.id}
                  intensity={8}
                  glareColor="rgba(140, 0, 0, 0.07)"
                  className="rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div>
                    <span className="text-xs font-bold tracking-wider text-[#8C0000] uppercase">
                      {office.branchLabel}
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-bold text-[#16181D]">{office.label}</h2>
                  </div>

                  <div className="mt-5 space-y-3 text-sm text-slate-700">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8C0000]" />
                      <span>{office.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 shrink-0 text-[#8C0000]" />
                      <div className="flex flex-wrap gap-x-4 gap-y-1">
                        <a
                          href={`tel:${office.phone.replace(/[^+\d]/g, '')}`}
                          className="font-medium text-[#16181D] hover:text-[#8C0000] hover:underline"
                        >
                          {office.phone}
                        </a>
                        {office.secondaryPhone && (
                          <a
                            href={`tel:${office.secondaryPhone.replace(/[^+\d]/g, '')}`}
                            className="font-medium text-[#16181D] hover:text-[#8C0000] hover:underline"
                          >
                            {office.secondaryPhone}
                          </a>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 shrink-0 text-[#8C0000]" />
                      <a href={`mailto:${office.email}`} className="text-[#8C0000] hover:underline">
                        {office.email}
                      </a>
                    </div>
                  </div>
                </TiltCard3D>
              ))}

              <TiltCard3D
                intensity={6}
                glareColor="rgba(140, 0, 0, 0.06)"
                className="rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8C0000]" />
                    <div>
                      <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">Office Hours</p>
                      <p className="mt-1 text-sm font-medium text-[#16181D]">{COMPANY_INFO.hours}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8C0000]" />
                    <div>
                      <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">Direct Desks</p>
                      <p className="mt-1 text-sm text-slate-700">
                        <a href={`mailto:${COMPANY_INFO.emails.info}`} className="hover:text-[#8C0000] hover:underline">
                          {COMPANY_INFO.emails.info}
                        </a>
                        {' · '}
                        <a href={`mailto:${COMPANY_INFO.emails.hr}`} className="hover:text-[#8C0000] hover:underline">
                          {COMPANY_INFO.emails.hr}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </div>

            <div className="parallax-3d lg:col-span-6">
              <TiltCard3D
                intensity={7}
                glareColor="rgba(140, 0, 0, 0.06)"
                className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-lg"
              >
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#8C0000] uppercase">
                  <Globe className="h-4 w-4" />
                  <span>Europe &amp; Africa Engineer Coverage</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#16181D]">
                  2,000+ Engineers in Europe · 100+ Engineers in Africa
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Dispatching certified L1–L3 engineers across the UK, Germany, France, Netherlands, Belgium,
                  Switzerland, Spain, Italy, Sweden, Nigeria, and wider EMEA.
                </p>
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-3">
                <AssetImage
                  src="/assets/stechad/Coverage-Map-b.png"
                  alt="Stechad Europe and Africa engineering coverage map"
                  width={1280}
                  height={456}
                  className="h-auto w-full rounded-lg object-contain"
                  fallbackTitle="Stechad Global Coverage Map"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs">
                <span className="text-slate-600">Looking for a dedicated infrastructure assessment?</span>
                <Link to="/consultation" className="font-semibold text-[#8C0000] hover:underline">
                  Book a Free IT Consultation →
                </Link>
              </div>
              </TiltCard3D>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Form */}
      <section className="reveal-3d bg-white/82 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-[#FAF8F8]/95 p-6 shadow-md sm:p-10">
            <ContactFormSection defaultServiceArea={requestedService} />
          </div>
        </div>
      </section>
    </div>
  );
};
