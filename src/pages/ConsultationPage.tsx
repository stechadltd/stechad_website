import React, { useRef, useState } from 'react';
import { CalendarCheck2, CheckCircle2, ShieldCheck, Timer } from 'lucide-react';
import { SECTORS, SERVICES } from '../data/stechadData';
import { AssetImage } from '../components/AssetImage';
import { FormFeedback, type ApiSubmissionResult } from '../components/FormFeedback';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { TiltCard3D } from '../components/TiltCard3D';
import { useScroll3D } from '../hooks/useScroll3D';

const CONSULTATION_TOPICS = [
  'Infrastructure & Network Readiness Audit',
  ...SERVICES.map((s) => s.title),
  ...SECTORS.map((sec) => `Industry Advisory: ${sec.title}`),
];

export const ConsultationPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScroll3D(pageRef);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [region, setRegion] = useState('Europe (UK / EU / Switzerland)');
  const [infrastructureFocus, setInfrastructureFocus] = useState(CONSULTATION_TOPICS[0]);
  const [timeline, setTimeline] = useState('Immediate (< 2 weeks)');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ApiSubmissionResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company,
          phone,
          region,
          infrastructureFocus,
          timeline,
          notes,
        }),
      });
      const data = (await res.json()) as ApiSubmissionResult;
      setResult(data);
      if (data.ok) {
        setName('');
        setEmail('');
        setCompany('');
        setPhone('');
        setNotes('');
      }
    } catch {
      setResult({ ok: false, error: 'Unable to reach Stechad booking service. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Free IT Consultation – Stechad"
        description="Schedule a free IT consultation with Stechad senior infrastructure architects across Europe and Africa."
      />

      <PageHero
        kicker="Technical Advisory"
        title="Book a Free IT Consultation"
        subtitle="Speak directly with a Stechad senior engineering architect about multi-site support, cybersecurity posture, or rapid engineer mobilization."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Free IT Consultation' }]}
      />

      <section className="reveal-3d bg-[#FAF8F8]/82 py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Advisory Panel */}
          <div className="parallax-3d space-y-6 lg:col-span-5">
            <TiltCard3D
              intensity={6}
              glareColor="rgba(140, 0, 0, 0.06)"
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-lg"
            >
              <AssetImage
                src="/assets/stechad/imageCunsult.png"
                alt="Stechad IT architecture consultation"
                eager
                priority
                width={1024}
                height={1024}
                className="h-60 w-full object-cover"
                fallbackTitle="Stechad IT Advisory"
              />
              <div className="p-6">
                <h2 className="font-display text-2xl font-bold text-[#16181D]">
                  What to expect from your 30-minute consultation
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  No generic sales decks. You will meet with a delivery architect experienced in European and African
                  multi-site infrastructure, compliance, and L1–L3 engineering staffing.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#8C0000]" />
                    <div>
                      <p className="text-sm font-semibold text-[#16181D]">Infrastructure &amp; Risk Assessment</p>
                      <p className="text-xs leading-relaxed text-slate-600">
                        Identify single points of failure, SLA gaps, licensing waste, and security vulnerabilities.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Timer className="mt-0.5 h-5 w-5 shrink-0 text-[#8C0000]" />
                    <div>
                      <p className="text-sm font-semibold text-[#16181D]">Rapid Mobilization Blueprint</p>
                      <p className="text-xs leading-relaxed text-slate-600">
                        Clear 2-hour, 4-hour, or NBD dispatch coverage options tailored to your office locations.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CalendarCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8C0000]" />
                    <div>
                      <p className="text-sm font-semibold text-[#16181D]">Transparent Cost Roadmap</p>
                      <p className="text-xs leading-relaxed text-slate-600">
                        Compare dedicated out-staffing vs. full-time in-house overhead before committing budget.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard3D>

            <div className="rounded-xl border border-rose-200 bg-rose-50/92 p-5 text-xs text-slate-700 shadow-sm">
              <div className="flex items-center gap-2 font-semibold text-[#8C0000]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Need urgent engineer dispatch today?</span>
              </div>
              <p className="mt-1.5 leading-relaxed">
                Call our UK desk at <strong className="text-[#16181D]">+44-(203) 4049376</strong> or Abuja desk at{' '}
                <strong className="text-[#16181D]">+234 80 8272 1797</strong> during business hours.
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <TiltCard3D
              intensity={4}
              glareColor="rgba(140, 0, 0, 0.05)"
              className="rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-md sm:p-10"
            >
              <h2 className="font-display text-2xl font-bold text-[#16181D]">Request Consultation Slot</h2>
              <p className="mt-1 text-sm text-slate-600">
                Complete the briefing details below and an architect will follow up with available times.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cons-name" className="block text-xs font-semibold text-slate-700">
                      Full Name <span className="text-[#8C0000]">*</span>
                    </label>
                    <input
                      id="cons-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000] focus:ring-2 focus:ring-[#8C0000]/15"
                    />
                  </div>
                  <div>
                    <label htmlFor="cons-email" className="block text-xs font-semibold text-slate-700">
                      Work Email <span className="text-[#8C0000]">*</span>
                    </label>
                    <input
                      id="cons-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000] focus:ring-2 focus:ring-[#8C0000]/15"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cons-company" className="block text-xs font-semibold text-slate-700">
                      Company / Organization <span className="text-[#8C0000]">*</span>
                    </label>
                    <input
                      id="cons-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Organization name"
                      className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000] focus:ring-2 focus:ring-[#8C0000]/15"
                    />
                  </div>
                  <div>
                    <label htmlFor="cons-phone" className="block text-xs font-semibold text-slate-700">
                      Phone Number
                    </label>
                    <input
                      id="cons-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+44 / +234"
                      className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000] focus:ring-2 focus:ring-[#8C0000]/15"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cons-region" className="block text-xs font-semibold text-slate-700">
                      Primary Operating Region
                    </label>
                    <select
                      id="cons-region"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                    >
                      <option value="Europe (UK / EU / Switzerland)">Europe (UK / EU / Switzerland)</option>
                      <option value="Africa (Nigeria / West & East Africa)">Africa (Nigeria / West &amp; East Africa)</option>
                      <option value="Cross-Border Europe & Africa">Cross-Border Europe &amp; Africa</option>
                      <option value="Remote / Global">Remote / Global</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cons-timeline" className="block text-xs font-semibold text-slate-700">
                      Target Timeline
                    </label>
                    <select
                      id="cons-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                    >
                      <option value="Immediate (< 2 weeks)">Immediate (&lt; 2 weeks)</option>
                      <option value="This Quarter (1–3 months)">This Quarter (1–3 months)</option>
                      <option value="Strategic Planning (3–6 months)">Strategic Planning (3–6 months)</option>
                      <option value="Exploratory Review">Exploratory Review</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="cons-focus" className="block text-xs font-semibold text-slate-700">
                    Primary Service or Infrastructure Focus
                  </label>
                  <select
                    id="cons-focus"
                    value={infrastructureFocus}
                    onChange={(e) => setInfrastructureFocus(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                  >
                    {CONSULTATION_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="cons-notes" className="block text-xs font-semibold text-slate-700">
                    Environment Details, Site Count, or Current Challenges
                  </label>
                  <textarea
                    id="cons-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share number of sites/users, key technologies (e.g. Cisco, Microsoft 365, Fortinet), or urgent pain points..."
                    className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000] focus:ring-2 focus:ring-[#8C0000]/15"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer rounded-md bg-[#8C0000] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6E0000] disabled:opacity-60"
                >
                  {submitting ? 'Submitting Request…' : 'Book Free IT Consultation'}
                </button>
              </form>

              <FormFeedback result={result} />
            </TiltCard3D>
          </div>
        </div>
      </section>
    </div>
  );
};
