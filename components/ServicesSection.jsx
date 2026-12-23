'use client';

import Image from 'next/image';
import {
  Laptop,
  Layers,
  Webhook,
  Gauge,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

const SERVICES = [
  {
    icon: Laptop,
    title: 'Full Stack Web App Development',
    image: '/images/servics/IMG-20260609-WA0004-1-1.jpg',
    tag: 'Complete Delivery',
    description:
      'Turn requirements into production-ready web platforms with clear architecture, secure data handling, and maintainable code.',
    deliverables: [
      'Next.js & React full-stack architecture',
      'Sanity CMS content modeling & Studio setup',
      'Responsive, accessible interfaces for all devices',
      'Automated testing & Vercel deployment pipelines',
    ],
  },
  {
    icon: Layers,
    title: 'Frontend Engineering & Design Systems',
    image: '/images/servics/experience-frontend.webp',
    tag: 'UI & Design Systems',
    description:
      'Build responsive, accessible, and intuitive user interfaces that engage users and reflect modern product standards.',
    deliverables: [
      'Pixel-perfect Figma-to-code implementations',
      'Tailwind CSS design systems and UI tokens',
      'Restrained micro-interactions & smooth transitions',
      'Strict WCAG accessibility & responsive layouts',
    ],
  },
  {
    icon: Webhook,
    title: 'API Engineering & Integrations',
    image: '/images/servics/IMG-20260824-WA0025.jpeg',
    tag: 'APIs & Services',
    description:
      'Connect transactional email infrastructure, content management systems, and third-party APIs with error-resilient endpoints.',
    deliverables: [
      'RESTful & serverless API architectures',
      'Headless CMS integrations (Sanity CMS)',
      'Email infrastructure (Resend, automated alerts)',
      'Secure payload validation & error handling',
    ],
  },
  {
    icon: Gauge,
    title: 'Code Restructuring & Performance',
    image: '/images/servics/IMG-20260929-WA0007.jpg',
    tag: 'Refactoring & SEO',
    description:
      'Modernize legacy codebases, eliminate technical debt, enhance load speeds, and elevate Core Web Vitals.',
    deliverables: [
      'Codebase auditing & modular refactoring',
      'Core Web Vitals performance tuning',
      'Technical SEO & OpenGraph metadata setup',
      'Cross-browser optimization & testing',
    ],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E7E5DC]">
      <div className="editorial-container">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto mb-16 lg:mb-20 text-center">
          <span className="editorial-eyebrow">
            What I Deliver
          </span>
          <h2 className="editorial-title mb-4">
            Engineering services built for real-world impact.
          </h2>
          <p className="editorial-lead">
            High-standards development services tailored for organizations, startups, and product teams seeking reliable digital execution.
          </p>
        </div>

        {/* 4 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="editorial-card overflow-hidden flex flex-col justify-between bg-white border border-[#E7E5DC] group shadow-card"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F7F6F0] border-b border-[#E7E5DC]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      quality={90}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded text-xs font-semibold text-[#174C3C] border border-[#E7E5DC] shadow-sm">
                      {service.tag}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded bg-[#EEF3F0] flex items-center justify-center text-[#174C3C] shrink-0 border border-[#174C3C]/10">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-sans text-xl font-black text-[#242B27] tracking-tight">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-sm text-[#68716A] leading-relaxed mb-6 font-normal">
                      {service.description}
                    </p>

                    <div className="space-y-2.5 pt-4 border-t border-[#E7E5DC]">
                      {service.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#174C3C] shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm text-[#242B27] leading-snug">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 sm:px-8 bg-[#F7F6F0] border-t border-[#E7E5DC] flex items-center justify-between">
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#174C3C] hover:underline"
                  >
                    <span>Inquire About This Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
