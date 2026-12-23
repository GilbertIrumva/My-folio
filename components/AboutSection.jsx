'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Building2, Code2, Database, Rocket } from 'lucide-react';

const FOCUS_AREAS = [
  {
    icon: Building2,
    title: 'Organizational Web Platforms',
    description:
      'Designing and developing tailored web platforms for NGOs, initiatives, and startups that elevate their message and engage global supporters.',
  },
  {
    icon: Code2,
    title: 'Codebase Restructuring & Modernization',
    description:
      'Auditing and refactoring legacy code into modular, maintainable architectures with Next.js, React, and TypeScript to boost velocity.',
  },
  {
    icon: Database,
    title: 'Headless CMS Integration',
    description:
      'Structuring Sanity CMS schemas so non-technical teams can publish content, update initiatives, and manage media without developer support.',
  },
  {
    icon: Rocket,
    title: 'Production Deployments & Reliability',
    description:
      'Setting up continuous deployment pipelines on Vercel and Render with optimized builds, SSL, custom domains, and automated email services.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E7E5DC]">
      <div className="editorial-container">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 lg:mb-20 text-center">
          <span className="editorial-eyebrow">
            About My Work & Background
          </span>
          <h2 className="editorial-title mb-5">
            Engineering sustainable digital systems with technical discipline.
          </h2>
          <p className="editorial-lead">
            I help organizations, startups, and community initiatives turn complex requirements into clean, high performing web platforms that scale gracefully.
          </p>
        </div>

        {/* Editorial Split: Image Composition + Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          
          {/* Visual Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-lg overflow-hidden border border-[#E7E5DC] bg-[#F7F6F0] shadow-card">
              <div className="aspect-[4/3] sm:aspect-[16/11] w-full relative overflow-hidden">
                <Image
                  src="/images/office.jpg"
                  alt="Gilbert Irumva at development workstation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="p-5 bg-white border-t border-[#E7E5DC]">
                <span className="text-xs font-bold font-mono uppercase tracking-wider text-[#174C3C] block mb-1">
                  Engineering Principles
                </span>
                <p className="text-xs text-[#68716A] leading-relaxed">
                  Focus on maintainable code, accessible design (WCAG), and responsive ergonomics that load rapidly across all devices.
                </p>
              </div>
            </div>


          </div>

          {/* Narrative Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-[#68716A] text-base sm:text-lg leading-relaxed font-normal">
            <p>
              I am a software developer with over three years of practical experience building, refining, and maintaining real world web applications. My path has centered on working directly with organizations, understanding their challenges, architecting the right solutions, and delivering digital tools that solve practical problems.
            </p>

            <p>
              A substantial part of my work involves <strong className="text-[#242B27] font-bold">real organizational websites</strong>, such as <strong className="text-[#242B27] font-bold">ACWA Africa</strong> (Arise Community Welfare Access) and <strong className="text-[#242B27] font-bold">Generation Aid</strong>. In each case, I was responsible for transforming organizational goals into polished, high performing websites that allow community leaders to share their mission with international partners and donors.
            </p>

            <p>
              Beyond greenfield development, I frequently step in to <strong className="text-[#242B27] font-bold">improve existing codebases</strong>. By restructuring cluttered code, eliminating render bottlenecks, establishing typed components, and introducing automated styling systems, I help teams regain developer velocity and ensure their applications remain scalable.
            </p>

            <p>
              I also specialize in <strong className="text-[#242B27] font-bold">integrating Content Management Systems (CMS)</strong>, specifically <strong className="text-[#242B27] font-bold">Sanity CMS</strong>. I design flexible content models and intuitive studio dashboards so that non-technical team members can publish updates, news, and reports independently without breaking site layouts or requiring code deployments.
            </p>

            {/* Verification Checklist */}
            <div className="pt-4 pb-2 border-t border-[#E7E5DC] grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#174C3C] shrink-0 mt-1" />
                <span className="text-xs sm:text-sm font-medium text-[#242B27]">
                  Clean Next.js & React architectures
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#174C3C] shrink-0 mt-1" />
                <span className="text-xs sm:text-sm font-medium text-[#242B27]">
                  Sanity headless CMS integration
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#174C3C] shrink-0 mt-1" />
                <span className="text-xs sm:text-sm font-medium text-[#242B27]">
                  Resend automated email delivery
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#174C3C] shrink-0 mt-1" />
                <span className="text-xs sm:text-sm font-medium text-[#242B27]">
                  Vercel & Render production deployments
                </span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#174C3C] hover:text-[#10382C] group"
              >
                <span>Explore my featured projects and case studies</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

        </div>

        {/* 4 Pillars of Practice */}
        <div className="pt-8 border-t border-[#E7E5DC]">
          <div className="max-w-2xl mx-auto mb-10 text-center">
            <span className="editorial-eyebrow">Areas of Expertise</span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#242B27] mt-1 tracking-tight">
              What I bring to development teams
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FOCUS_AREAS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="editorial-card p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded bg-[#EEF3F0] flex items-center justify-center text-[#174C3C] mb-5 border border-[#174C3C]/10">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h4 className="text-lg font-bold text-[#242B27] mb-2 tracking-tight">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#68716A] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
