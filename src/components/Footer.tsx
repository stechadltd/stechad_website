import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/stechadData';
import { AssetImage } from './AssetImage';
import { FormFeedback, type ApiSubmissionResult } from './FormFeedback';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ApiSubmissionResult | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as ApiSubmissionResult;
      setResult(data);
      if (data.ok) setEmail('');
    } catch {
      setResult({ ok: false, error: 'Unable to subscribe right now. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#8C0000] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top Row: Brand, Newsletter, Socials */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
          {/*<div className="max-w-md">
            <AssetImage
              src="/assets/stechad/Logo-white.png"
              alt="Stechad"
              className="h-10 w-auto object-contain"
              fallbackTitle="STECHAD"
            />
            <h3 className="mt-6 font-display text-lg font-semibold text-white">Subscribe to our Newsletter</h3>
            <form onSubmit={handleSubscribe} className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Newsletter email address"
                className="w-full rounded-md bg-white px-4 py-2.5 text-sm text-[#16181D] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-white/40 sm:w-64"
              />
              <button
                type="submit"
                disabled={submitting}
                className="cursor-pointer whitespace-nowrap shrink-0 rounded-md bg-[#C8102E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A30B24] disabled:opacity-60"
              >
                {submitting ? 'Subscribing…' : 'Subscribe'}
              </button>
            </form>
            {result && (
              <div className="mt-2 rounded-lg bg-white text-left">
                <FormFeedback result={result} />
              </div>
            )}
          </div>*/}

          <div className="flex items-center gap-3">
            {COMPANY_INFO.socials.map((soc) => {
              const icon =
                soc.name === 'Facebook' ? (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.29-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.25v2.35H7.4v3.2h2.78V22h3.32Z" />
                  </svg>
                ) : soc.name === 'Instagram' ? (
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                  </svg>
                );

              return (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Stechad on ${soc.name}`}
                  title={soc.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#8C0000] shadow-sm transition-transform hover:scale-105 hover:bg-rose-100"
                >
                  {icon}
                </a>
              );
            })}
          </div>
        </div>

        {/* Middle Row: 4-Column Information Grid */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="font-display text-base font-bold text-white">About Us</h4>
            <p className="mt-3 text-sm leading-relaxed text-rose-100/85">{COMPANY_INFO.aboutShort}</p>
            <div className="mt-4 space-y-2 text-xs text-rose-100">
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0" />
                <a href="tel:+442034049376" className="hover:underline">
                  {COMPANY_INFO.phones.ukRaw} (UK)
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0" />
                <a href="tel:+2348082721797" className="hover:underline">
                  +2348082721797 (NG)
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.emails.sales}`} className="hover:underline">
                  {COMPANY_INFO.emails.sales}
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">Address</h4>
            <div className="mt-3 space-y-4 text-xs leading-relaxed text-rose-100/90">
              <div>
                <span className="font-semibold text-white">LONDON BRANCH: </span>
                71-75 Shelton Street, Covent Garden, WC2H 9JQ, London, United Kingdom
              </div>
              <div>
                <span className="font-semibold text-white">ABUJA BRANCH: </span>
                135, 6th Avenue, Gwarinpa 900108, Abuja, Nigeria.
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">Services</h4>
            <ul className="mt-3 space-y-2 text-xs text-rose-100/90">
              <li>
                <Link to="/services/desktop-support" className="underline underline-offset-4 hover:text-white">
                  Desktop Support
                </Link>
              </li>
              <li>
                <Link to="/services/euc" className="underline underline-offset-4 hover:text-white">
                  EUC
                </Link>
              </li>
              <li>
                <Link to="/services/network-engineering" className="underline underline-offset-4 hover:text-white">
                  Network Engineering
                </Link>
              </li>
              <li>
                <Link to="/services/it-staffing-out-staffing" className="underline underline-offset-4 hover:text-white">
                  IT Staffing &amp; Out-staffing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/data-center-experienced-engineers"
                  className="underline underline-offset-4 hover:text-white"
                >
                  Data Center Exp. Eng.
                </Link>
              </li>
              <li>
                <Link
                  to="/services/cable-and-configuration-of-network-devices"
                  className="underline underline-offset-4 hover:text-white"
                >
                  C&amp;C of Net. Devices
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">Quick Links</h4>
            <ul className="mt-3 space-y-2 text-xs text-rose-100/90">
              <li>
                <Link to="/" className="underline underline-offset-4 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="underline underline-offset-4 hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="underline underline-offset-4 hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="underline underline-offset-4 hover:text-white">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/sales" className="underline underline-offset-4 hover:text-white">
                  Sales
                </Link>
              </li>
              <li>
                <Link to="/contact" className="underline underline-offset-4 hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/customer-cabinet" className="underline underline-offset-4 hover:text-white">
                  Customer Cabinet
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="underline underline-offset-4 hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-rose-100/80 sm:flex-row">
          <p>© 2026 STECHAD</p>
        </div>
      </div>

      {/* Floating Quick Actions (Respects Mobile Sticky Cap) */}
      <a
        href="https://wa.me/442034049376"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Send us a message on WhatsApp"
        className="fixed bottom-4 left-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="h-5 w-5" />
      </a>

      {/*<button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to Top"
        className="fixed bottom-4 right-4 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-white/25 bg-[#6E0000] text-white shadow-lg transition-colors hover:bg-[#520000]"
      >
        <ArrowUp className="h-4 w-4" />
      </button>*/}
    </footer>
  );
};
