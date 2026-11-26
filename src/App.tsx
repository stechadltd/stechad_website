import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { CASE_STUDIES, SECTORS, SERVICES } from './data/stechadData';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SpatialBackdrop3D } from './components/SpatialBackdrop3D';
import { HomePage } from './pages/HomePage';

const StechadAiAdvisor = lazy(() =>
  import('./components/StechadAiAdvisor').then((m) => ({ default: m.StechadAiAdvisor }))
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const CareersPage = lazy(() => import('./pages/CareersPage').then((m) => ({ default: m.CareersPage })));
const CaseStudiesPage = lazy(() =>
  import('./pages/CaseStudiesPage').then((m) => ({ default: m.CaseStudiesPage }))
);
const CaseStudyDetailPage = lazy(() =>
  import('./pages/CaseStudyDetailPage').then((m) => ({ default: m.CaseStudyDetailPage }))
);
const ConsultationPage = lazy(() =>
  import('./pages/ConsultationPage').then((m) => ({ default: m.ConsultationPage }))
);
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const CustomerCabinetPage = lazy(() =>
  import('./pages/CustomerCabinetPage').then((m) => ({ default: m.CustomerCabinetPage }))
);
const PrivacyAuditPage = lazy(() =>
  import('./pages/PrivacyAuditPage').then((m) => ({ default: m.PrivacyAuditPage }))
);
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })));
const SalesPage = lazy(() => import('./pages/SalesPage').then((m) => ({ default: m.SalesPage })));
const SectorDetailPage = lazy(() =>
  import('./pages/SectorDetailPage').then((m) => ({ default: m.SectorDetailPage }))
);
const SectorsPage = lazy(() => import('./pages/SectorsPage').then((m) => ({ default: m.SectorsPage })));
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));

function PageRouteFallback() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center bg-white/80 py-20">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#8C0000]/25 border-t-[#8C0000]" />
    </div>
  );
}

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <section className="bg-[#FAF8F8]/88 py-24">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="font-mono-num text-xs font-bold tracking-widest text-[#8C0000] uppercase">Error 404</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#16181D]">Page Not Found</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          The page you requested could not be found. Browse our complete directory of IT services, sectors, and case
          studies below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="rounded-md bg-[#8C0000] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6E0000]"
          >
            Back to Home
          </Link>
          <Link
            to="/services"
            className="rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#16181D] hover:border-[#8C0000]"
          >
            All Services
          </Link>
          <Link
            to="/privacy-policy"
            className="rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#16181D] hover:border-[#8C0000]"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </section>
  );
}

function AppShell() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollToTopOnRoute />
      <SpatialBackdrop3D pathname={pathname} />
      <div className="relative z-10 flex min-h-screen flex-col text-[#16181D]">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<PageRouteFallback />}>
            <Routes>
              {/* Primary Pages */}
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/it-sectors" element={<SectorsPage />} />
              <Route path="/it-sectors/:slug" element={<SectorDetailPage />} />
              <Route path="/case-studies" element={<CaseStudiesPage />} />
              <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/join-us" element={<CareersPage />} />
              <Route path="/open-positions" element={<CareersPage />} />
              <Route path="/sales" element={<SalesPage />} />
              <Route path="/consultation" element={<ConsultationPage />} />
              <Route path="/consultation_form" element={<ConsultationPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/new-contact" element={<ContactPage />} />
              <Route path="/customer-cabinet" element={<CustomerCabinetPage />} />
              <Route path="/privacy-policy" element={<PrivacyAuditPage />} />

              {/* Legacy stechad.com Service URL Aliases */}
              {SERVICES.map((srv) => (
                <Route
                  key={srv.legacyPath}
                  path={srv.legacyPath}
                  element={<ServiceDetailPage explicitSlug={srv.slug} />}
                />
              ))}

              {/* Legacy stechad.com IT Sector URL Aliases */}
              {SECTORS.map((sec) => (
                <Route
                  key={sec.legacyPath}
                  path={sec.legacyPath}
                  element={<SectorDetailPage explicitSlug={sec.slug} />}
                />
              ))}

              {/* Legacy stechad.com Case Study URL Aliases */}
              {CASE_STUDIES.map((cs) => (
                <Route
                  key={cs.legacyPath}
                  path={cs.legacyPath}
                  element={<CaseStudyDetailPage explicitSlug={cs.slug} />}
                />
              ))}

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
      <Suspense fallback={null}>
        <StechadAiAdvisor />
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
