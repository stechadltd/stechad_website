import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, CheckCircle2, MapPin, Upload } from 'lucide-react';
import { COMPANY_INFO, OPEN_POSITIONS, type JobPosition } from '../data/stechadData';
import { AssetImage } from '../components/AssetImage';
import { CountUpStat } from '../components/CountUpStat';
import { FormFeedback, type ApiSubmissionResult } from '../components/FormFeedback';
import { SeoHead } from '../components/SeoHead';
import { TiltCard3D } from '../components/TiltCard3D';
import { useScroll3D } from '../hooks/useScroll3D';

const WHY_JOIN = [
  {
    title: 'Global Reach',
    description: 'Work with diverse clients and teams across Europe and Africa.',
  },
  {
    title: 'Flexible Work Models',
    description: 'Choose from remote, hybrid, or onsite roles.',
  },
  {
    title: 'Career Advancement',
    description: 'Access to training, mentorship, and certification support.',
  },
  {
    title: 'Cutting-Edge Projects',
    description: 'Contribute to impactful work across various industries.',
  },
  {
    title: 'Culture of Excellence',
    description: 'We thrive on collaboration, continuous learning, and innovation.',
  },
];

export const CareersPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const applyFormRef = useRef<HTMLDivElement | null>(null);
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(OPEN_POSITIONS[0].id);
  useScroll3D(pageRef);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [roleTitle, setRoleTitle] = useState<string>(OPEN_POSITIONS[0].title);
  const [location, setLocation] = useState('Abuja, Nigeria');
  const [workModel, setWorkModel] = useState('Onsite');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ApiSubmissionResult | null>(null);

  const jumpToApply = (pos: JobPosition) => {
    setRoleTitle(pos.title);
    setLocation(pos.location);
    setWorkModel(pos.employmentType.includes('Remote') ? 'Remote' : 'Onsite');
    applyFormRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch('/api/careers/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          roleTitle,
          location,
          workModel,
          portfolioUrl,
          cvFileName,
          coverNote,
        }),
      });
      const data = (await res.json()) as ApiSubmissionResult;
      setResult(data);
      if (data.ok) {
        setFullName('');
        setEmail('');
        setPhone('');
        setPortfolioUrl('');
        setCvFileName('');
        setCoverNote('');
      }
    } catch {
      setResult({ ok: false, error: 'Failed to submit application. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Careers – Stechad"
        description="Join the Stechad team across Europe and Africa. Explore open roles in Project Management, Sales, HR, Content Creation, and Engineering."
      />

      {/* Careers Hero */}
      <section className="bg-slate-50/82 py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-wider text-[#8C0000] uppercase">CAREERS AT STECHAD</p>
            <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#16181D] md:text-5xl">
              Join The Stechad Team
            </h1>
            <p className="mt-2 font-display text-2xl font-bold text-[#8C0000]">Join Our Talent Pool</p>
            <p className="mt-3 text-sm text-slate-600">We empower global businesses with advanced I.T. services.</p>

            <div className="mt-7 flex flex-wrap gap-10">
              <CountUpStat
                value={53}
                suffix="+"
                label="Happy Staff"
                valueClassName="text-3xl font-extrabold text-[#16181D]"
              />
              <CountUpStat
                value={100}
                suffix="%"
                label="Client Satisfaction"
                valueClassName="text-3xl font-extrabold text-[#16181D]"
              />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => applyFormRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#8C0000] px-6 py-3 text-sm font-semibold text-white hover:bg-[#6E0000]"
              >
                <span>Apply Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#open-positions"
                className="inline-flex items-center rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:border-[#8C0000] hover:text-[#8C0000]"
              >
                See Open Positions
              </a>
            </div>
          </div>

          <div className="parallax-3d flex justify-center lg:col-span-6">
            <TiltCard3D intensity={9} glareColor="rgba(140, 0, 0, 0.08)" className="rounded-2xl border border-slate-200/80 bg-white/85 p-3 shadow-xl">
              <AssetImage
                src="/assets/stechad/Image-for-web-2.png"
                alt="Stechad team talent pool illustration"
                eager
                priority
                width={1024}
                height={739}
                className="max-h-[380px] w-auto rounded-xl object-contain"
                fallbackTitle="Join The Stechad Team"
              />
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="reveal-3d bg-white/82 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold text-[#16181D]">Who We Are</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We are an IT Outsourcing firm that delivers cutting-edge IT services &amp; solutions to diverse
              industries across Europe and Africa, specializing in IT Staffing, IT Infrastructure, Consultancy,
              Cybersecurity, Cloud Computing, Break &amp; Fix Hardware Maintenance, Project Management, amidst others.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              With our dynamic team of remote and onsite engineers, we are ready to meet your IT needs for one-off
              projects, short-term collaboration, or long-term commitments. Stechad goes beyond outsourcing to being
              your strategic IT partner.
            </p>
            <div className="mt-6">
              <Link
                to="/about"
                className="inline-flex items-center rounded-md bg-[#8C0000] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6E0000]"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="parallax-3d lg:col-span-6">
            <TiltCard3D intensity={8} className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <AssetImage
                src="/assets/stechad/Image-for-web-4b.png"
                alt="Stechad engineers in data center"
                width={750}
                height={843}
                className="h-full max-h-[360px] w-full object-cover"
                fallbackTitle="Who We Are"
              />
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* Why Join Stechad */}
      <section className="reveal-3d bg-slate-50/82 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold text-[#16181D]">Why Join Stechad?</h2>
            <ul className="mt-6 space-y-4">
              {WHY_JOIN.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8C0000]" />
                  <div className="text-sm leading-relaxed text-slate-700">
                    <strong className="text-[#16181D]">{item.title}:</strong> {item.description}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="parallax-3d lg:col-span-6">
            <TiltCard3D intensity={8} className="overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-lg">
              <AssetImage
                src="/assets/stechad/Group-11-qmgktjws3d3sc6jbvzkvszfsrgw2t9mdbvi08pwem4.png"
                alt="Stechad specialist working in collaborative office"
                width={550}
                height={550}
                className="h-full max-h-[360px] w-full object-cover"
                fallbackTitle="Why Join Stechad"
              />
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="open-positions" className="reveal-3d bg-white/82 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold tracking-wider text-[#8C0000] uppercase">Open Positions</p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#16181D]">
              See Available Positions at Stechad
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {OPEN_POSITIONS.map((pos) => {
              const isOpen = expandedRoleId === pos.id;
              return (
                <TiltCard3D
                  key={pos.id}
                  intensity={5}
                  glareColor="rgba(140, 0, 0, 0.05)"
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white/94 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#16181D]">{pos.title}</h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="h-3.5 w-3.5 text-[#8C0000]" />
                          {pos.employmentType}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#8C0000]" />
                          {pos.location}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Start: {pos.startDate}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setExpandedRoleId(isOpen ? null : pos.id)}
                        className="cursor-pointer rounded-md border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-[#8C0000] hover:text-[#8C0000]"
                      >
                        {isOpen ? 'Hide Details' : 'Read More'}
                      </button>
                      <button
                        type="button"
                        onClick={() => jumpToApply(pos)}
                        className="cursor-pointer rounded-md bg-[#8C0000] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6E0000]"
                      >
                        Apply
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="border-t border-slate-200 bg-slate-50 px-6 py-6 text-sm text-slate-700">
                      <div className="grid gap-6 md:grid-cols-2">
                        <div>
                          <h4 className="font-display text-xs font-bold tracking-wider text-[#8C0000] uppercase">
                            Role Description
                          </h4>
                          <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed">
                            {pos.descriptionPoints.map((pt) => (
                              <li key={pt}>{pt}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-display text-xs font-bold tracking-wider text-[#8C0000] uppercase">
                            Your Profile
                          </h4>
                          <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed">
                            {pos.profilePoints.map((pt) => (
                              <li key={pt}>{pt}</li>
                            ))}
                          </ul>
                          <div className="mt-4 rounded-lg border border-slate-200 bg-white p-3 text-xs">
                            <p>
                              <strong>Remuneration:</strong> {pos.salary}
                            </p>
                            <p className="mt-1">
                              <strong>HR Contact:</strong> {COMPANY_INFO.emails.hr}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </TiltCard3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section ref={applyFormRef} className="reveal-3d border-t border-slate-200 bg-slate-50/82 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-md md:p-10">
            <h2 className="font-display text-2xl font-bold text-[#16181D]">Submit Your Career Application</h2>
            <p className="mt-2 text-sm text-slate-600">
              Apply directly for an open position or join our Europe &amp; Africa L1–L3 engineering talent pool.
            </p>

            <form onSubmit={handleApply} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Full Name <span className="text-[#8C0000]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Email Address <span className="text-[#8C0000]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+44 / +234"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Position <span className="text-[#8C0000]">*</span>
                  </label>
                  <select
                    value={roleTitle}
                    onChange={(e) => setRoleTitle(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                  >
                    {OPEN_POSITIONS.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title} ({p.location})
                      </option>
                    ))}
                    <option value="L1–L3 Field / Remote IT Engineer">L1–L3 Field / Remote IT Engineer (Talent Pool)</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Current City / Country</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Abuja, Nigeria or London, UK"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Preferred Work Model</label>
                  <select
                    value={workModel}
                    onChange={(e) => setWorkModel(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                  >
                    <option value="Onsite">Onsite</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Remote">Remote</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">LinkedIn or Portfolio URL</label>
                  <input
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Attach CV / Resume Reference</label>
                  <label className="mt-1 flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-slate-300 px-3.5 py-2.5 text-xs text-slate-600 hover:border-[#8C0000]">
                    <Upload className="h-4 w-4 text-[#8C0000]" />
                    <span className="truncate">{cvFileName || 'Select PDF / DOCX file…'}</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="sr-only"
                      onChange={(e) => setCvFileName(e.target.files?.[0]?.name || '')}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Cover Letter / Summary</label>
                <textarea
                  rows={4}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Briefly summarize your experience, certifications, and availability…"
                  className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full cursor-pointer rounded-md bg-[#8C0000] px-6 py-3 text-sm font-semibold text-white hover:bg-[#6E0000] disabled:opacity-60"
              >
                {submitting ? 'Submitting Application…' : 'Submit Application'}
              </button>
            </form>

            <FormFeedback result={result} />
          </div>
        </div>
      </section>
    </div>
  );
};
