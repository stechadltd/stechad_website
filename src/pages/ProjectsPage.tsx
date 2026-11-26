import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Globe } from 'lucide-react';
import { COMPANY_INFO, PROJECTS_HIGHLIGHTS } from '../data/stechadData';
import { AssetImage } from '../components/AssetImage';
import { FormFeedback, type ApiSubmissionResult } from '../components/FormFeedback';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { TiltCard3D } from '../components/TiltCard3D';
import { useScroll3D } from '../hooks/useScroll3D';

export const ProjectsPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScroll3D(pageRef);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Abuja, Nigeria');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ApiSubmissionResult | null>(null);

  const enterpriseProjects = PROJECTS_HIGHLIGHTS.filter((p) => p.category === 'Enterprise Delivery');
  const csrProjects = PROJECTS_HIGHLIGHTS.filter((p) => p.category === 'CSR & Events');

  const handleEmpowerHerSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          name,
          location,
          challenge: note || 'EmpowerHer Tech Initiative Registration / Sponsorship Inquiry',
          serviceArea: 'EmpowerHer Tech Initiative (CSR)',
          preference: 'Email',
        }),
      });
      const data = (await res.json()) as ApiSubmissionResult;
      setResult(data);
      if (data.ok) {
        setName('');
        setEmail('');
        setNote('');
      }
    } catch {
      setResult({ ok: false, error: 'Unable to reach server. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Projects & Initiatives – Stechad"
        description="Explore Stechad's European enterprise project deployments (Megatech, Nouryon, DOW, Mercedes) and social impact initiatives including EmpowerHer Tech."
      />

      <PageHero
        kicker="Projects & Initiatives"
        title="Enterprise Rollouts & Community Impact"
        subtitle="Multi-country field engineering dispatches alongside initiatives empowering the next generation of women in technology."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
      />

      {/* Enterprise Delivery Highlights */}
      <section className="reveal-3d bg-white/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#16181D] md:text-3xl">
                Enterprise Delivery Track Record
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Proven multi-country execution across Europe, UK, and Africa.
              </p>
            </div>
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C0000] hover:underline"
            >
              <span>View Sector Case Studies</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {enterpriseProjects.map((proj) => (
              <TiltCard3D
                key={proj.id}
                intensity={7}
                glareColor="rgba(140, 0, 0, 0.08)"
                className="rounded-xl border border-slate-200 bg-white/95 p-6 shadow-sm hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <Globe className="h-3.5 w-3.5 text-[#8C0000]" />
                    <span>{proj.date}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#16181D]">{proj.client}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{proj.summary}</p>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* EmpowerHer Tech & Events */}
      <section className="reveal-3d bg-slate-50/82 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#16181D] md:text-3xl">CSR &amp; Community Events</h2>

          <div className="mt-8 space-y-8">
            {csrProjects.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-sm"
              >
                <div className="grid items-center gap-8 p-6 md:grid-cols-12 md:p-8">
                  <div className={item.image ? 'md:col-span-6' : 'md:col-span-12'}>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#8C0000]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{item.date}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#16181D]">{item.client}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                    {item.id === 'empowerher' && (
                      <p className="mt-3 text-xs font-medium text-slate-500">
                        Direct CSR desk: {COMPANY_INFO.emails.csr} · {COMPANY_INFO.phones.ngCsr}
                      </p>
                    )}
                  </div>
                  {item.image && (
                    <div className="parallax-3d md:col-span-6">
                      <TiltCard3D intensity={8} className="overflow-hidden rounded-xl shadow-md">
                        <AssetImage
                          src={item.image}
                          alt={item.client}
                          className="w-full rounded-xl object-cover"
                          fallbackTitle={item.client}
                        />
                      </TiltCard3D>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* EmpowerHer Registration Form */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-bold text-[#16181D]">
                Sign Up &amp; Support EmpowerHer Tech Initiative
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Dedicated to empowering high school girls in Abuja, Nigeria with Basic, Intermediate, and Advanced IT
                skills, mentorship, and health sensitisation sessions.
              </p>
            </div>

            <form onSubmit={handleEmpowerHerSignup} className="mt-6 grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name or School / Sponsor Name *"
                className="rounded-md border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#8C0000]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address *"
                className="rounded-md border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#8C0000]"
              />
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location *"
                className="rounded-md border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#8C0000]"
              />
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Interest (Student, Mentor, School Partner, Sponsor)"
                className="rounded-md border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#8C0000]"
              />
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="cursor-pointer rounded-md bg-[#8C0000] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#6E0000] disabled:opacity-60"
                >
                  {submitting ? 'Submitting…' : 'Sign Up'}
                </button>
              </div>
            </form>
            <FormFeedback result={result} />
          </div>
        </div>
      </section>
    </div>
  );
};
