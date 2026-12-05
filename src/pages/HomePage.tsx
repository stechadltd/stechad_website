import { ArrowLeft, ArrowRight, CheckCircle2, Quote } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AssetImage } from '../components/AssetImage';
import { ContactFormSection } from '../components/ContactFormSection';
import { CountUpStat } from '../components/CountUpStat';
import { SeoHead } from '../components/SeoHead';
import { ServiceCard3D } from '../components/ServiceCard3D';
import { StechadGlobe3D } from '../components/StechadGlobe3D';
import { TiltCard3D } from '../components/TiltCard3D';
import {
  AWARDS,
  CLIENTS_LIST,
  HERO_SLIDES,
  HOME_STATS,
  SERVICES,
  TECHNOLOGIES_LIST,
  TESTIMONIALS,
  WHAT_MAKES_US_DIFFERENT,
} from '../data/stechadData';
import { useScroll3D } from '../hooks/useScroll3D';

const CLIENT_SLIDES = [
  {
    src: '/assets/aistudio/image_7003f665.png',
    alt: 'Stechad enterprise clients including S&P Global, Tesco, Hitachi Energy, and Capgemini',
    fallbackTitle: 'S&P Global · Tesco · Hitachi Energy · Capgemini',
  },
  {
    src: '/assets/aistudio/image_8ac72e8c.png',
    alt: 'Stechad enterprise clients including Adidas, Nike, Amazon, FedEx, and Shell',
    fallbackTitle: 'Adidas · Nike · Amazon · FedEx · Shell',
  },
  {
    src: '/assets/aistudio/image_26908041.png',
    alt: 'Stechad enterprise clients including Sephora, Reckitt Benckiser, Salesforce, and Johnson & Johnson',
    fallbackTitle: 'Sephora · Reckitt Benckiser · Salesforce · Johnson & Johnson',
  },
];

export const HomePage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [heroIndex, setHeroIndex] = useState(0);
  const [awardIndex, setAwardIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [clientIndex, setClientIndex] = useState(0);
  const [clientsPaused, setClientsPaused] = useState(false);

  const featuredServices = SERVICES.filter((s) => s.featuredOnHome);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setHeroIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || clientsPaused) return;

    const timer = window.setInterval(() => {
      setClientIndex((i) => (i + 1) % CLIENT_SLIDES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [clientsPaused]);

  useScroll3D(pageRef);

  const currentHero = HERO_SLIDES[heroIndex];
  const currentAward = AWARDS[awardIndex];
  const visibleTestimonials = [
    TESTIMONIALS[testimonialIndex % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIndex + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIndex + 2) % TESTIMONIALS.length],
  ];

  return (
    <div ref={pageRef} className="overflow-x-clip">
      <SeoHead
        title="Stechad – Global IT Outsourcing, Infrastructure & Cybersecurity"
        description="Transforming businesses across Europe and Africa with IT staffing, network engineering, cloud computing, cybersecurity, and 24/7 enterprise support."
      />

      {/* 1. HERO SECTION WITH CRIMSON-WHITE 3D GLOBE BACKDROP */}
      <section className="relative flex min-h-[560px] items-center overflow-hidden bg-gradient-to-br from-[#630000]/92 via-[#8C0000]/88 to-[#3B0005]/92 py-12 text-white sm:py-16 lg:min-h-[660px]">
        {/* Subtle Interactive 3D Globe Backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <StechadGlobe3D
            mode="hero-backdrop"
            className="h-full w-full opacity-80"
          />
        </div>

        {/* Readability Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#580000]/82 via-[#7A0000]/42 to-transparent"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            {/*<div className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-wider text-rose-200 uppercase">
              <span>Europe &amp; Africa IT Delivery</span>
              <span aria-hidden="true">·</span>
              <span>London &amp; Abuja</span>
            </div>*/}

            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              {currentHero.title}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-rose-100/90 md:hidden">
              {currentHero.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-8">
              <Link
                to={currentHero.ctaTo}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-white px-6 py-3 text-sm font-bold text-[#8C0000] shadow-md transition-colors hover:bg-rose-50"
              >
                <span>{currentHero.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Show hero slide ${idx + 1}: ${s.title}`}
                    onClick={() => setHeroIndex(idx)}
                    className={`h-2.5 cursor-pointer rounded-full transition-all ${
                      heroIndex === idx ? 'w-8 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center lg:col-span-6">
            <TiltCard3D intensity={10} className="w-full max-w-sm rounded-2xl border border-white/20 bg-[#3A0006]/55 p-3 shadow-2xl sm:max-w-md sm:p-4 lg:max-w-none">
              <AssetImage
                src={currentHero.image}
                alt={currentHero.imageAlt}
                eager
                priority={heroIndex === 0}
                width={heroIndex === 0 ? 364 : 528}
                height={heroIndex === 0 ? 439 : 332}
                className="mx-auto max-h-[300px] w-auto rounded-xl object-contain sm:max-h-[380px]"
                fallbackTitle="Stechad IT Engineers"
              />
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* 2. SIX-METRIC GLOBAL FOOTPRINT BAR */}
      <section className="hidden border-b border-slate-200/80 bg-white/84 py-10 lg:block">
        <div className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:grid-cols-6 lg:px-8">
          {HOME_STATS.slice(0, 3).map((stat) => (
            <CountUpStat
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              className="text-center lg:text-left"
              valueClassName="text-3xl font-extrabold text-[#16181D]"
              labelClassName="text-xs font-medium text-slate-600"
            />
          ))}

          <div className="col-span-2 text-center sm:col-span-3 lg:col-span-1 lg:text-left">
            <p className="font-display text-sm font-bold leading-snug text-[#16181D]">
              Empowering global businesses with advanced I.T. services
            </p>
          </div>

          {HOME_STATS.slice(3).map((stat) => (
            <CountUpStat
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              className="text-center lg:text-right"
              valueClassName="text-3xl font-extrabold text-[#16181D]"
              labelClassName="text-xs font-medium text-slate-600"
            />
          ))}
        </div>
      </section>

      {/* 3. WHO WE ARE */}
      <section className="reveal-3d bg-white/80 py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#16181D] md:text-4xl">
              Who We Are
            </h2>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-base leading-relaxed text-slate-600">
                We are an IT Outsourcing firm that delivers cutting-edge IT services &amp; solutions to diverse
                industries across Europe and Africa, specializing in IT Staffing, IT Infrastructure, Consultancy,
                Cybersecurity, Cloud Computing, Break &amp; Fix Hardware Maintenance, Project Management, amidst others.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                With our dynamic team of remote and onsite engineers, we are ready to meet your IT needs for one-off
                projects, short-term collaboration, or long-term commitments. Stechad goes beyond outsourcing to being
                your strategic IT partner.
              </p>
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#8C0000] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6E0000]"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="parallax-3d lg:col-span-6">
              <TiltCard3D intensity={9} className="overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-lg">
                <AssetImage
                  src="/assets/stechad/Image-for-web-4b.png"
                  alt="Stechad engineers collaborating inside a server room"
                  width={750}
                  height={843}
                  className="h-full w-full object-cover"
                  fallbackTitle="Stechad Global Engineering Team"
                />
              </TiltCard3D>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT WE DO — FEATURED 3D INTERACTIVE SERVICE CARDS */}
      <section className="reveal-3d bg-slate-50/80 py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#16181D] md:text-4xl">
              What We Do
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
              We offer a range of IT services as represented below. However, what we do isn&apos;t just about services;
              it&apos;s about forging lasting partnerships and delivering results. We&apos;re committed to being your
              trusted partner in achieving your I.T. goals.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((srv) => (
              <ServiceCard3D key={srv.slug} service={srv} variant="crimson" ctaLabel="View Details" />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-[#8C0000] bg-white/90 px-6 py-2.5 text-sm font-semibold text-[#8C0000] transition-colors hover:bg-[#8C0000] hover:text-white"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. GLOBAL NETWORK 3D SHOWCASE (RE-COLORED CRIMSON & WHITE GLOBE + COUPLING SERVER RACKS) */}
      {/* <section aria-label="Interactive 3D Global Delivery Network" className="bg-[#180407]">
        <StechadGlobe3D mode="showcase" className="h-[580px] w-full md:h-[650px]" />
      </section> */}

      {/* 6. BOOK A FREE IT CONSULTATION */}
      <section className="reveal-3d bg-[#8C0000]/92 py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              Book a Free IT Consultation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-rose-100/90 md:text-base">
              Stop letting technology hold your business back. Let&apos;s discuss your current challenges and build a
              tailored IT strategy that drives growth, enhances security, and saves you money.
            </p>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-white">The consultation will:</p>
              <ul className="mt-3 space-y-2.5 text-sm text-rose-100">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-white" />
                  <span>Assess your current IT infrastructure.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-white" />
                  <span>Identify hidden security vulnerabilities.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-white" />
                  <span>Discover cost-effective solutions for your goals.</span>
                </li>
              </ul>

              <div className="mt-8">
                <Link
                  to="/consultation"
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#C8102E] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-white hover:text-[#8C0000]"
                >
                  <span>Get Your Free Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="parallax-3d lg:col-span-6">
              <TiltCard3D intensity={9} className="overflow-hidden rounded-2xl border border-white/15 bg-[#6E0000] shadow-xl">
                <AssetImage
                  src="/assets/stechad/imageCunsult.png"
                  alt="IT consultant reviewing infrastructure strategy with client"
                  width={1024}
                  height={1024}
                  className="h-full max-h-[380px] w-full object-cover"
                  fallbackTitle="Book a Free IT Consultation"
                />
              </TiltCard3D>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TECHNOLOGIES WE WORK WITH */}
      <section className="reveal-3d bg-white/82 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#16181D] md:text-4xl">
            Technologies We Work With
          </h2>
          <div className="mx-auto mt-8 max-w-4xl">
            <AssetImage
              src="/assets/stechad/Tools-Used-New-T-Desktop-C-1024x391.png"
              alt="Technologies Stechad works with including Cisco, Lenovo, Dell, Apple, HP, IBM, Hitachi, Microsoft, Symantec, Avaya, EMC, Linux, Citrix, VMware, Ekahau, Check Point, AppSense, Juniper, Fortinet"
              width={1024}
              height={391}
              className="mx-auto h-auto w-full object-contain"
              fallbackTitle="Enterprise Technology Ecosystem"
            />
          </div>
          <p className="sr-only">{TECHNOLOGIES_LIST.join(', ')}</p>
        </div>
      </section>

      {/* 8. AWARDS CAROUSEL */}
      <section className="reveal-3d bg-gradient-to-r from-[#8C0000]/92 via-[#A01020]/90 to-[#F3E5E7]/85 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Awards
          </h2>

          <div className="relative mt-8 overflow-hidden rounded-2xl border border-white/20 bg-[#6B000A]/90 p-6 text-white shadow-xl md:p-10">
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-6">
                <span className="inline-block text-xs font-semibold tracking-wider text-rose-200 uppercase">
                  Award · Recognition
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
                  {currentAward.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-rose-100/90 md:text-base">
                  {currentAward.subtitle}
                </p>

                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Previous award"
                    onClick={() => setAwardIndex((i) => (i - 1 + AWARDS.length) % AWARDS.length)}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#8C0000]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next award"
                    onClick={() => setAwardIndex((i) => (i + 1) % AWARDS.length)}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#8C0000]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <div className="ml-2 flex items-center gap-1.5">
                    {AWARDS.map((a, idx) => (
                      <button
                        key={a.id}
                        type="button"
                        aria-label={`View award ${idx + 1}: ${a.title}`}
                        onClick={() => setAwardIndex(idx)}
                        className={`h-2 cursor-pointer rounded-full transition-all ${
                          awardIndex === idx ? 'w-6 bg-white' : 'w-2 bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-center md:col-span-6">
                <div className="overflow-hidden rounded-xl border border-white/20 bg-white/5 p-2 shadow-lg">
                  <AssetImage
                    src={currentAward.image}
                    alt={currentAward.title}
                    className="h-72 w-full max-w-sm rounded-lg object-cover"
                    fallbackTitle={currentAward.title}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CAREERS BANNER — DO YOU SEE A FUTURE WITH US? */}
      <section className="reveal-3d bg-white/80 py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold text-[#8C0000]">Do you see a future with us?</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#16181D] md:text-4xl">
              Join our Team of experienced engineers
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
              Work with diverse enterprise clients across Europe and Africa across flexible remote, hybrid, and
              onsite deployments.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/careers"
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#8C0000] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6E0000]"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/open-positions"
                className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md border border-slate-300 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-[#8C0000] hover:text-[#8C0000]"
              >
                View Open Positions
              </Link>
            </div>
          </div>

          <div className="parallax-3d mt-10 flex justify-center">
            <TiltCard3D intensity={9} className="rounded-2xl p-2">
              <AssetImage
                src="/assets/stechad/Image-for-web-2.png"
                alt="Engineer testing future technology in modern pod chair"
                width={1024}
                height={739}
                className="max-h-[340px] w-auto rounded-2xl object-contain"
                fallbackTitle="Stechad Careers"
              />
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS CAROUSEL */}
      <section className="reveal-3d bg-[#8C0000]/92 py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              Testimonials
            </h2>
            <p className="mt-2 text-sm font-medium text-rose-100 md:text-base">
              Don&apos;t Just Take Our Words For It
            </p>
            <div className="mt-6 flex items-center justify-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonials"
                onClick={() => setTestimonialIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#8C0000] transition-colors hover:bg-rose-100"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonials"
                onClick={() => setTestimonialIndex((i) => (i + 1) % TESTIMONIALS.length)}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#8C0000] transition-colors hover:bg-rose-100"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {visibleTestimonials.map((t) => (
              <TiltCard3D
                key={t.name}
                intensity={7}
                glareColor="rgba(140, 0, 0, 0.08)"
                className="flex flex-col justify-between rounded-xl bg-white p-6 text-[#16181D] shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-bold text-[#16181D]">{t.name}</h3>
                      <p className="text-xs text-slate-500">{t.role}</p>
                      <p className="text-xs font-medium text-slate-600">{t.company}</p>
                    </div>
                    <Quote className="h-6 w-6 shrink-0 text-[#8C0000]/30" />
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-slate-700">&ldquo;{t.quote}&rdquo;</p>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* 11. WHAT MAKES US DIFFERENT? */}
      <section className="reveal-3d bg-white/80 py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-medium text-slate-600">What makes us</p>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#16181D] md:text-4xl">
              Different?
            </h2>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md bg-[#8C0000] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E0000]"
              >
                Contact Us Now
              </Link>
            </div>
          </div>

          <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
            {WHAT_MAKES_US_DIFFERENT.map((item) => (
              <TiltCard3D
                key={item.title}
                intensity={6}
                glareColor="rgba(140, 0, 0, 0.08)"
                className="rounded-xl border border-slate-200/80 bg-white/90 p-5 shadow-sm"
              >
                <h3 className="font-display text-base font-bold tracking-tight text-[#16181D]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* 12. OUR CLIENTS CAROUSEL */}
      <section className="border-y border-slate-200/80 bg-slate-50/82 py-14">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#16181D] md:text-4xl">
              Our Clients
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Trusted by global enterprises and high-growth organizations worldwide
            </p>
          </div>

          <div
            onMouseEnter={() => setClientsPaused(true)}
            onMouseLeave={() => setClientsPaused(false)}
            onFocus={() => setClientsPaused(true)}
            onBlur={() => setClientsPaused(false)}
            className="mx-auto mt-8 max-w-4xl"
          >
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white px-4 py-6 shadow-sm sm:px-10 sm:py-8">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translate3d(-${clientIndex * 100}%, 0, 0)` }}
              >
                {CLIENT_SLIDES.map((slide) => (
                  <div key={slide.src} className="flex w-full shrink-0 items-center justify-center px-2">
                    <AssetImage
                      src={slide.src}
                      alt={slide.alt}
                      width={960}
                      height={150}
                      className="mx-auto h-14 w-auto max-w-full object-contain sm:h-20 md:h-24"
                      fallbackTitle={slide.fallbackTitle}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                aria-label="Previous client logos"
                onClick={() => setClientIndex((i) => (i - 1 + CLIENT_SLIDES.length) % CLIENT_SLIDES.length)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:border-[#8C0000] hover:text-[#8C0000]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {CLIENT_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    aria-label={`View client slide ${idx + 1}: ${slide.fallbackTitle}`}
                    onClick={() => setClientIndex(idx)}
                    className={`h-2 cursor-pointer rounded-full transition-all ${
                      clientIndex === idx ? 'w-7 bg-[#8C0000]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Next client logos"
                onClick={() => setClientIndex((i) => (i + 1) % CLIENT_SLIDES.length)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:border-[#8C0000] hover:text-[#8C0000]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <p className="sr-only">
            {[
              ...CLIENTS_LIST,
              'S&P Global',
              'Tesco',
              'Hitachi Energy',
              'Capgemini',
              'Sephora',
              'Reckitt Benckiser',
              'Salesforce',
              'Johnson & Johnson',
            ].join(', ')}
          </p>
        </div>
      </section>

      {/* 13. INLINE CONTACT FORM */}
      <section className="reveal-3d bg-white/82 py-18">
        <div className="px-4 sm:px-6 lg:px-8">
          <ContactFormSection />
        </div>
      </section>
    </div>
  );
};
