import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Headphones, KeyRound, Lock, Mail, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/stechadData';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { TiltCard3D } from '../components/TiltCard3D';
import { useScroll3D } from '../hooks/useScroll3D';

export const CustomerCabinetPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScroll3D(pageRef);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Customer Cabinet – Stechad"
        description="Stechad Customer Cabinet portal information — SLA ticket access, external portal configuration notice, and direct support escalation channels."
      />

      <PageHero
        kicker="Client Portal Access"
        title="Customer Cabinet"
        subtitle="Manage active Stechad engineering dispatches, SLA health metrics, and client account documentation."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Customer Cabinet' }]}
      />

      <section className="reveal-3d bg-[#FAF8F8]/82 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <TiltCard3D
            intensity={5}
            glareColor="rgba(140, 0, 0, 0.06)"
            className="rounded-2xl border border-slate-200 bg-white/95 p-8 shadow-lg sm:p-10"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-[#8C0000]">
                <Lock className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-[#8C0000] uppercase">
                  External Authentication Required
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#16181D]">
                  Enterprise CRM &amp; SSO Integration Notice
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  On the live Stechad platform, the Customer Cabinet connects directly to Stechad&apos;s production client
                  CRM and ticketing backend. Because live client credentials, OAuth/SSO tokens, and encrypted SLA ticket
                  records reside on Stechad&apos;s external production environment, this rebuild does not simulate
                  authentication or display mock customer records.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>
                  <p className="font-semibold">Required Configuration for Live SSO</p>
                  <p className="mt-1 text-xs leading-relaxed text-amber-900">
                    To enable in-app Customer Cabinet sign-in, bind your production CRM API endpoint and SSO/OAuth
                    provider credentials in environment configuration.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Headphones className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>
                  <p className="font-semibold">Existing Client Account Access</p>
                  <p className="mt-1 text-xs leading-relaxed text-amber-900">
                    Authorized enterprise clients can sign in directly on Stechad&apos;s production cabinet URL or
                    contact your Service Delivery Manager for ticket status.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <a
                href="https://stechad.com/customer-cabinet/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#FAF8F8] px-4 py-3.5 text-sm font-semibold text-[#16181D] transition-colors hover:border-[#8C0000] hover:text-[#8C0000]"
              >
                <span>Open Live Portal</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <Link
                to="/contact?service=Technical+Support"
                className="flex items-center justify-between rounded-xl bg-[#8C0000] px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E0000]"
              >
                <span>Submit Support Request</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/consultation"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-[#16181D] transition-colors hover:border-[#8C0000] hover:text-[#8C0000]"
              >
                <span>Schedule SLA Review</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-slate-100 pt-6 text-xs text-slate-600">
              <a
                href={`mailto:${COMPANY_INFO.emails.sales}`}
                className="inline-flex items-center gap-2 hover:text-[#8C0000]"
              >
                <Mail className="h-3.5 w-3.5 text-[#8C0000]" />
                <span>{COMPANY_INFO.emails.sales}</span>
              </a>
              <a href="tel:+442034049376" className="inline-flex items-center gap-2 hover:text-[#8C0000]">
                <Phone className="h-3.5 w-3.5 text-[#8C0000]" />
                <span>UK: {COMPANY_INFO.phones.uk}</span>
              </a>
              <a href="tel:+2348082721797" className="inline-flex items-center gap-2 hover:text-[#8C0000]">
                <Phone className="h-3.5 w-3.5 text-[#8C0000]" />
                <span>Abuja: {COMPANY_INFO.phones.ngPrimary}</span>
              </a>
            </div>
          </TiltCard3D>
        </div>
      </section>
    </div>
  );
};
