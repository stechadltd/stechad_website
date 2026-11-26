import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MANAGEMENT_TEAM } from '../data/stechadData';
import { AssetImage } from '../components/AssetImage';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { TiltCard3D } from '../components/TiltCard3D';
import { useScroll3D } from '../hooks/useScroll3D';

export const AboutPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScroll3D(pageRef);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="About – Stechad"
        description="Learn about Stechad Ltd: an international IT outsourcing partner founded in Europe delivering staffing, infrastructure, cloud, and cybersecurity across Europe and Africa."
      />

      <PageHero
        kicker="About Stechad"
        title="WHO WE ARE"
        subtitle="We are an IT Outsourcing firm delivering cutting-edge IT services and strategic partnerships across Europe and Africa."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      {/* Who We Are */}
      <section className="reveal-3d bg-white/82 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-base leading-relaxed text-slate-700">
              We are an IT Outsourcing firm that delivers cutting-edge IT services &amp; solutions to diverse
              industries across Europe and Africa, specializing in IT Staffing, IT Infrastructure, Consultancy,
              Cybersecurity, Cloud Computing, Break &amp; Fix Hardware Maintenance, Project Management, amidst others.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              With our dynamic team of remote and onsite engineers, we are ready to meet your IT needs for one-off
              projects, short-term collaboration, or long-term commitments. Stechad goes beyond outsourcing to being
              your strategic IT partner.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-md bg-[#8C0000] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6E0000]"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-[#8C0000] hover:text-[#8C0000]"
              >
                Contact Our Team
              </Link>
            </div>
          </div>

          <div className="parallax-3d lg:col-span-6">
            <TiltCard3D intensity={8} className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <AssetImage
                src="/assets/stechad/ai-generated-systems-analyst-consultant-8211245.jpg"
                alt="Systems analyst inspecting server racks inside a data center"
                eager
                priority
                width={1080}
                height={739}
                className="h-full max-h-[420px] w-full object-cover"
                fallbackTitle="Stechad Infrastructure & Operations"
              />
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* What We Stand For */}
      <section className="reveal-3d bg-[#8C0000]/92 py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">WHAT WE STAND FOR</h2>
          <p className="mt-6 text-base leading-relaxed text-rose-100/95">
            Our mission is to empower businesses of all sizes and industries to succeed in the digital age. We achieve
            this by providing world-class I.T outsourcing services, utilizing the latest technologies, and offering
            outstanding customer support.
          </p>
          <p className="mt-4 text-base leading-relaxed text-rose-100/95">
            <strong>At STECHAD</strong>, we believe that technology is a powerful enabler, and we strive to help our
            clients harness this power to drive growth and success. We work closely with our clients to understand their
            unique needs and challenges, and develop customized solutions that are tailored to their specific
            requirements.
          </p>
        </div>
      </section>

      {/* Delivering Advanced Technical Services */}
      <section className="reveal-3d bg-slate-50/82 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#16181D]">
            Delivering Advanced Technical Services
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-700">
            Whether you&apos;re a small start-up or a large enterprise, our services are designed to help you improve
            your operational efficiency, increase your productivity, and enhance your bottom line. Our values are based
            on honesty, transparency, and integrity, and we are committed to delivering services that are reliable,
            efficient, and affordable.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            <strong>Founded in Europe</strong> in May 2020 by Dr. Adaora Precious Dagogo, our mission is to empower
            businesses with technology, enabling them to achieve their strategic goals. Adapting to evolving client
            needs, we serve organizations worldwide, unwaveringly committed to technology-driven success through
            continuous innovation and expertise.
          </p>
        </div>
      </section>

      {/* Management Team */}
      <section className="reveal-3d bg-white/82 py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#16181D] md:text-4xl">
              Management Team
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Cross-border leadership guiding Stechad engineering, operations, and talent delivery across Europe and
              Africa.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {MANAGEMENT_TEAM.map((member) => (
              <TiltCard3D
                key={member.id}
                intensity={9}
                glareColor="rgba(140, 0, 0, 0.08)"
                className="flex flex-col items-center rounded-xl border border-slate-200 bg-white/95 p-5 text-center shadow-sm transition-shadow hover:shadow-xl"
              >
                <div
                  className="h-44 w-44 overflow-hidden rounded-full border-2 border-[#8C0000]/15 bg-slate-50 shadow-sm"
                >
                  <AssetImage
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    width={300}
                    height={300}
                    className="h-full w-full object-cover"
                    fallbackTitle={member.name}
                  />
                </div>
                <div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#16181D]">{member.name}</h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#8C0000]">{member.role}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{member.bio}</p>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
