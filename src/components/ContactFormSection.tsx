import React, { useState } from 'react';
import { SECTORS, SERVICES } from '../data/stechadData';
import { FormFeedback, type ApiSubmissionResult } from './FormFeedback';

interface ContactFormSectionProps {
  defaultServiceArea?: string;
  heading?: string;
  subheading?: string;
}

const SERVICE_AREA_OPTIONS = [
  'IT Support for Financial Services',
  ...SECTORS.filter((s) => s.slug !== 'financial-sector').map((s) => `IT Support for ${s.title}`),
  ...SERVICES.map((s) => s.title),
];

export const ContactFormSection: React.FC<ContactFormSectionProps> = ({
  defaultServiceArea = SERVICE_AREA_OPTIONS[0],
  heading = 'Contact US!',
  subheading = 'How Can we help solve your problems?',
}) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [challenge, setChallenge] = useState('');
  const [serviceArea, setServiceArea] = useState(defaultServiceArea);
  const [preference, setPreference] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ApiSubmissionResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, location, challenge, serviceArea, preference }),
      });
      const data = (await res.json()) as ApiSubmissionResult;
      setResult(data);
      if (data.ok) {
        setEmail('');
        setName('');
        setLocation('');
        setChallenge('');
        setPreference('');
      }
    } catch {
      setResult({ ok: false, error: 'Unable to reach the Stechad backend server. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="text-center">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#16181D] md:text-4xl">{heading}</h2>
        <p className="mt-2 text-sm text-slate-600">{subheading}</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
            Email <span className="text-[#8C0000]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#16181D] outline-none transition-colors focus:border-[#8C0000] focus:ring-2 focus:ring-[#8C0000]/15"
          />
        </div>

        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
            Name <span className="text-[#8C0000]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Company Name"
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#16181D] outline-none transition-colors focus:border-[#8C0000] focus:ring-2 focus:ring-[#8C0000]/15"
          />
        </div>

        <div>
          <label htmlFor="contact-location" className="block text-xs font-semibold text-slate-700">
            Location <span className="text-[#8C0000]">*</span>
          </label>
          <input
            id="contact-location"
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="eg. London"
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#16181D] outline-none transition-colors focus:border-[#8C0000] focus:ring-2 focus:ring-[#8C0000]/15"
          />
        </div>

        <div>
          <label htmlFor="contact-challenge" className="block text-xs font-semibold text-slate-700">
            Brief Description of your current IT Challenge <span className="text-[#8C0000]">*</span>
          </label>
          <textarea
            id="contact-challenge"
            required
            rows={4}
            value={challenge}
            onChange={(e) => setChallenge(e.target.value)}
            placeholder="Message"
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#16181D] outline-none transition-colors focus:border-[#8C0000] focus:ring-2 focus:ring-[#8C0000]/15"
          />
        </div>

        <div>
          <label htmlFor="contact-service-area" className="block text-xs font-semibold text-slate-700">
            Service Area <span className="text-[#8C0000]">*</span>
          </label>
          <select
            id="contact-service-area"
            value={serviceArea}
            onChange={(e) => setServiceArea(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#16181D] outline-none transition-colors focus:border-[#8C0000] focus:ring-2 focus:ring-[#8C0000]/15"
          >
            {SERVICE_AREA_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-preference" className="block text-xs font-semibold text-slate-700">
            Preference <span className="text-[#8C0000]">*</span>
          </label>
          <input
            id="contact-preference"
            type="text"
            required
            value={preference}
            onChange={(e) => setPreference(e.target.value)}
            placeholder="Preferred contact method and time"
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#16181D] outline-none transition-colors focus:border-[#8C0000] focus:ring-2 focus:ring-[#8C0000]/15"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full cursor-pointer rounded-md bg-[#8C0000] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6E0000] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Sending…' : 'Send'}
        </button>
      </form>

      <FormFeedback result={result} />
    </div>
  );
};
