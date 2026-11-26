import React, { useRef, useState } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { COMPANY_INFO } from '../data/stechadData';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { TiltCard3D } from '../components/TiltCard3D';
import { useScroll3D } from '../hooks/useScroll3D';

export const PrivacyAuditPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScroll3D(pageRef);
  const [analyticsConsent, setAnalyticsConsent] = useState<boolean>(() => {
    try {
      return localStorage.getItem('stechad_analytics_consent') === 'granted';
    } catch {
      return false;
    }
  });
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveConsent = (granted: boolean) => {
    setAnalyticsConsent(granted);
    try {
      localStorage.setItem('stechad_analytics_consent', granted ? 'granted' : 'essential-only');
    } catch {
      // ignore storage failure in restricted frames
    }
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Privacy Policy – Stechad"
        description="Stechad GDPR/NDPR Privacy Policy and Cookie Settings."
      />

      <PageHero
        kicker="Governance & Privacy"
        title="Privacy Policy"
        subtitle="Data protection commitments and cookie preference controls for Stechad Ltd."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="reveal-3d bg-[#FAF8F8]/82 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Privacy Policy + Cookie Preferences */}
          <div className="grid gap-8 lg:grid-cols-12">
            <TiltCard3D
              intensity={4}
              glareColor="rgba(140, 0, 0, 0.05)"
              className="rounded-2xl border border-slate-200 bg-white/95 p-8 shadow-sm lg:col-span-7"
            >
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#8C0000] uppercase">
                <Lock className="h-4 w-4" />
                <span>Data Protection &amp; Compliance</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#16181D]">Privacy Notice ({COMPANY_INFO.legalName})</h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                <p>
                  {COMPANY_INFO.legalName}, operating from London ({COMPANY_INFO.offices[0].address}) and Abuja (
                  {COMPANY_INFO.offices[1].address}), processes contact, consultation, recruitment, and whitepaper
                  request data strictly to deliver IT services, respond to inquiries, and manage candidate evaluations
                  in compliance with UK GDPR, EU GDPR, and the Nigeria Data Protection Regulation (NDPR).
                </p>
                <p>
                  All inquiries submitted through this application are stored structured on the platform server and routed
                  to authorized regional desks (<span className="font-medium text-[#16181D]">sales@stechad.com</span>,{' '}
                  <span className="font-medium text-[#16181D]">hr@stechad.com</span>,{' '}
                  <span className="font-medium text-[#16181D]">info@stechad.com</span>)
                </p>
                <p>
                  You may request access, correction, or erasure of your records at any time by contacting{' '}
                  <a href={`mailto:${COMPANY_INFO.emails.info}`} className="font-semibold text-[#8C0000] hover:underline">
                    {COMPANY_INFO.emails.info}
                  </a>
                  .
                </p>
              </div>
            </TiltCard3D>

            <TiltCard3D
              intensity={5}
              glareColor="rgba(140, 0, 0, 0.05)"
              className="rounded-2xl border border-slate-200 bg-white/95 p-8 shadow-sm lg:col-span-5"
            >
              <h3 className="font-display text-xl font-bold text-[#16181D]">Cookie Preferences</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Essential cookies/storage preserve interactive navigation and form state. Optional analytics consent is
                disabled by default unless explicitly opted in.
              </p>
              <div className="mt-5 space-y-3 rounded-xl border border-slate-200 bg-[#FAF8F8] p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#16181D]">Essential Functional Storage</span>
                  <span className="rounded bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-800">Always Active</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200 pt-3">
                  <span className="font-semibold text-[#16181D]">Optional Telemetry &amp; Analytics</span>
                  <span className="font-semibold text-slate-600">
                    {analyticsConsent ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleSaveConsent(false)}
                  className="cursor-pointer rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#16181D] hover:border-[#8C0000]"
                >
                  Essential Only
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveConsent(true)}
                  className="cursor-pointer rounded-md bg-[#8C0000] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6E0000]"
                >
                  Accept Optional Analytics
                </button>
              </div>
              {savedNotice && (
                <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Cookie preference saved locally.</span>
                </p>
              )}
            </TiltCard3D>
          </div>
        </div>
      </section>
    </div>
  );
};
