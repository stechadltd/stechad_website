import React, { useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { SALES_INDUSTRIES, SALES_ROLES } from '../data/stechadData';
import { AssetImage } from '../components/AssetImage';
import { FormFeedback, type ApiSubmissionResult } from '../components/FormFeedback';
import { SeoHead } from '../components/SeoHead';
import { TiltCard3D } from '../components/TiltCard3D';
import { useScroll3D } from '../hooks/useScroll3D';

export const SalesPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScroll3D(pageRef);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('');
  const [industry, setIndustry] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ApiSubmissionResult | null>(null);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);

  const triggerBlobDownload = (url: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Stechad-Exposing-Hidden-IT-Financial-Pitfalls.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch('/api/sales/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, role, industry }),
      });
      const data = (await res.json()) as ApiSubmissionResult;
      setResult(data);

      if (data.ok) {
        if (data.pdfBase64) {
          const binary = window.atob(data.pdfBase64);
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
          }
          const blob = new Blob([bytes], { type: 'application/pdf' });
          const nextUrl = URL.createObjectURL(blob);
          setPdfBlobUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return nextUrl;
          });
          triggerBlobDownload(nextUrl);
        } else if (data.downloadUrl) {
          const fileRes = await fetch(data.downloadUrl, { credentials: 'same-origin' });
          const blob = await fileRes.blob();
          const nextUrl = URL.createObjectURL(blob);
          setPdfBlobUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return nextUrl;
          });
          triggerBlobDownload(nextUrl);
        }
      }
    } catch {
      setResult({ ok: false, error: 'Unable to process guide download. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Sales – Stechad"
        description="Download Stechad's free executive guide: Exposing Hidden IT Financial Pitfalls — your roadmap to a more efficient, cost-effective IT strategy."
      />

      {/* Crimson Hero Band */}
      <section className="relative bg-gradient-to-br from-[#6B0000]/92 via-[#8C0000]/90 to-[#3B0005]/94 py-14 text-white md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="parallax-3d flex justify-center lg:col-span-5">
            <TiltCard3D
              intensity={12}
              className="rounded-xl border border-white/25 bg-white/12 p-3 shadow-2xl"
            >
              <div>
                <AssetImage
                  src="/assets/stechad/Book-Cover-200x331.jpg"
                  alt="Exposing Hidden IT Financial Pitfalls book cover"
                  eager
                  priority
                  width={200}
                  height={331}
                  className="h-72 w-auto rounded-lg object-contain shadow-lg"
                  fallbackTitle="Exposing Hidden IT Financial Pitfalls"
                />
              </div>
            </TiltCard3D>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-rose-200 uppercase">Stechad Executive Guide</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white md:text-5xl">
              Exposing Hidden IT Financial Pitfalls
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-rose-100/90">
              A detailed strategic guide to eliminating unseen infrastructure waste, fragmented support contracts, and
              preventable IT downtime.
            </p>
          </div>
        </div>
      </section>

      {/* Content + Lead Capture Form */}
      <section className="reveal-3d bg-white/82 py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold leading-snug text-[#8C0000] md:text-3xl">
              Are you ready to transform your IT department and safeguard your organization from costly financial
              pitfalls?
            </h2>
            <p className="mt-4 text-sm text-slate-600">Here is a detailed guide to help you.</p>
            <h3 className="mt-6 font-display text-lg font-bold text-[#16181D]">
              Exposing Hidden IT Financial Pitfalls
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Download your free guide now. This comprehensive guide is your roadmap to a more efficient, cost-effective
              IT strategy. Don&apos;t wait; your financial success depends on it.
            </p>
          </div>

          <div className="lg:col-span-7">
            <TiltCard3D
              intensity={4}
              glareColor="rgba(140, 0, 0, 0.05)"
              className="rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-xl md:p-8"
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="sales-name" className="block text-xs font-semibold text-slate-700">
                    Name <span className="text-[#8C0000]">*</span>
                  </label>
                  <input
                    id="sales-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                  />
                </div>

                <div>
                  <label htmlFor="sales-email" className="block text-xs font-semibold text-slate-700">
                    Email <span className="text-[#8C0000]">*</span>
                  </label>
                  <input
                    id="sales-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                  />
                </div>

                <div>
                  <label htmlFor="sales-phone" className="block text-xs font-semibold text-slate-700">
                    Phone <span className="text-[#8C0000]">*</span>
                  </label>
                  <input
                    id="sales-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+44 / +234"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                  />
                </div>

                <div>
                  <label htmlFor="sales-role" className="block text-xs font-semibold text-slate-700">
                    What best describes your role? <span className="text-[#8C0000]">*</span>
                  </label>
                  <select
                    id="sales-role"
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                  >
                    <option value="">Please Select</option>
                    {SALES_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="sales-industry" className="block text-xs font-semibold text-slate-700">
                    What best describes your Industry? <span className="text-[#8C0000]">*</span>
                  </label>
                  <select
                    id="sales-industry"
                    required
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#8C0000]"
                  >
                    <option value="">Please Select</option>
                    {SALES_INDUSTRIES.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#8C0000] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6E0000] disabled:opacity-60"
                >
                  <Download className="h-4 w-4" />
                  <span>{submitting ? 'Preparing Guide…' : 'Download'}</span>
                </button>
              </form>

              <FormFeedback result={result} />

              {result?.ok && (pdfBlobUrl || result.downloadUrl) && (
                <div className="mt-3 text-center">
                  <a
                    href={pdfBlobUrl || result.downloadUrl}
                    download="Stechad-Exposing-Hidden-IT-Financial-Pitfalls.pdf"
                    className="text-xs font-semibold text-[#8C0000] underline"
                  >
                    Click here if your download did not start automatically
                  </a>
                </div>
              )}
            </TiltCard3D>
          </div>
        </div>
      </section>
    </div>
  );
};
