'use client';

import Image from 'next/image';
import { ExternalLink, ArrowUpRight, CheckCircle2, Globe } from 'lucide-react';
import GithubIcon from '@/components/icons/GithubIcon';

const FEATURED_PROJECTS = [
  {
    number: '01',
    id: 'acwa-africa',
    title: 'ACWA Africa',
    subtitle: 'Arise Community Welfare Access Platform',
    websiteUrl: 'https://www.acwaafrica.org/',
    image: '/images/Acwa.png',
    imageAlt: 'ACWA Africa official website platform screenshot',
    category: 'Community Welfare & Humanitarian Action',
    deployment: 'Vercel',
    organization:
      'A Turkana County community organization advancing peace, child protection, education, and sustainable livelihoods.',
    problem:
      'ACWA needed an accessible, fast-loading site to document programs and reach partners, with staff-managed publishing.',
    contribution:
      'Built the responsive Next.js platform, integrated Sanity so staff can manage content, and routed inquiries through Resend.',
    outcome:
      'The platform helps ACWA present programs, share updates with partners, and manage its own content.',
    techStack: ['Next.js', 'Sanity CMS', 'Resend', 'JavaScript', 'Tailwind CSS'],
    repoUrl: null,
  },
  {
    number: '02',
    id: 'generation-aid',
    title: 'Generation Aid',
    subtitle: 'Refugee-Led Youth Education Platform',
    websiteUrl: 'https://www.generationaid.org/',
    image: '/images/genaid.png',
    imageAlt: 'Generation Aid digital education platform screenshot',
    category: 'Education & Digital Inclusion',
    deployment: 'Vercel',
    organization:
      'A refugee-led Kakuma initiative helping displaced youth access digital skills, STEM education, and vocational learning.',
    problem:
      'The team needed a credible home for its learning programs and student stories, and a way to connect with partners.',
    contribution:
      'Built the Next.js and TypeScript site, added a Sanity publishing workflow, and connected Resend for applications and inquiries.',
    outcome:
      'The mobile-ready platform presents programs and stories and supports volunteer and partner inquiries.',
    techStack: ['Next.js', 'TypeScript', 'Sanity CMS', 'Resend', 'Tailwind CSS'],
    repoUrl: null,
  },
  {
    number: '03',
    id: 'scholarship-zone',
    title: 'ScholarshipZone',
    subtitle: 'Global Scholarship Discovery and Application SaaS',
    websiteUrl: 'https://scholarshipzone.onrender.com/',
    image: '/images/demo.png',
    imageAlt: 'ScholarshipZone full stack platform interface screenshot',
    category: 'Full Stack SaaS Platform',
    deployment: 'Render',
    organization:
      'A scholarship discovery and application platform connecting students with university funding opportunities.',
    problem:
      'Students face scattered scholarship listings and deadlines; reviewers need a structured way to assess applications.',
    contribution:
      'Built the React and Node.js application, scholarship filters, JWT authentication, and an admin application-review workflow.',
    outcome:
      'Deployed on Render with scholarship search, responsive dashboards, and structured applicant management.',
    techStack: ['React', 'Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'Tailwind CSS'],
    repoUrl: 'https://github.com/GilbertIrumva/scholarship-hub',
  },
];

export default function ProjectCaseStudies() {
  return (
    <section id="projects" className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E7E5DC]">
      <div className="editorial-container">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 lg:mb-20 text-center">
          <span className="editorial-eyebrow">
            Featured Work & Case Studies
          </span>
          <h2 className="editorial-title mb-4">
            Selected work built for real organizations and users.
          </h2>
          <p className="editorial-lead">
            A concise look at the challenge, my contribution, and the outcome for each project.
          </p>
        </div>

        {/* Large Editorial Project Cards */}
        <div className="space-y-16 lg:space-y-24">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="editorial-card overflow-hidden bg-white border border-[#E7E5DC] shadow-card group"
            >
              {/* Card Header Bar */}
              <div className="p-6 sm:p-8 bg-[#F7F6F0] border-b border-[#E7E5DC] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl font-black text-[#174C3C]">
                    {project.number}
                  </span>
                  <span className="w-px h-6 bg-[#D8D5C8]" />
                  <span className="text-xs font-sans font-semibold uppercase tracking-wider text-[#4F6C56]">
                    {project.category}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#68716A] hidden sm:inline">
                    Hosting: <strong className="text-[#242B27] font-semibold">{project.deployment}</strong>
                  </span>
                  {project.websiteUrl && (
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !py-2 !px-4 text-xs uppercase tracking-wider font-semibold"
                    >
                      <span>View Live Website</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Main Content Layout */}
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  
                  {/* Left Column: Visual Screenshot & Links (5 cols) */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="relative rounded-md overflow-hidden border border-[#E7E5DC] bg-[#F7F6F0] group-hover:border-[#174C3C]/30 transition-colors shadow-subtle">
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={project.image}
                          alt={project.imageAlt}
                          fill
                          quality={90}
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover group-hover:scale-102 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-3 bg-white border-t border-[#E7E5DC] flex items-center justify-between text-[11px] text-[#68716A]">
                        <span>Verified Production Interface</span>
                        <span className="flex items-center gap-1 font-medium text-[#174C3C]">
                          <Globe className="w-3 h-3" /> Live
                        </span>
                      </div>
                    </div>

                    {/* Action Links Bar */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {project.websiteUrl && (
                        <a
                          href={project.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174C3C] hover:underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Visit {project.title}</span>
                        </a>
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#68716A] hover:text-[#242B27] transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>View Source Code</span>
                        </a>
                      )}
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="pt-3 border-t border-[#E7E5DC]">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#68716A] block mb-2">
                        Technologies Used
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-medium px-2.5 py-1 rounded bg-[#F7F6F0] text-[#174C3C] border border-[#E7E5DC]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Editorial Narrative (7 cols) */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <h3 className="font-sans text-2xl sm:text-3xl font-black text-[#242B27] tracking-tight leading-tight mb-1">
                        {project.title}
                      </h3>
                      <p className="text-sm font-medium text-[#4F6C56]">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* 1. Organisation Description */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#174C3C] mb-1.5 flex items-center gap-1.5">
                        Project Context
                      </h4>
                      <p className="text-sm text-[#68716A] leading-relaxed">
                        {project.organization}
                      </p>
                    </div>

                    {/* 2. The Problem Addressed */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#174C3C] mb-1.5 flex items-center gap-1.5">
                        Challenge
                      </h4>
                      <p className="text-sm text-[#68716A] leading-relaxed">
                        {project.problem}
                      </p>
                    </div>

                    {/* 3. My Contribution */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#174C3C] mb-1.5 flex items-center gap-1.5">
                        My Contribution
                      </h4>
                      <p className="text-sm text-[#68716A] leading-relaxed">
                        {project.contribution}
                      </p>
                    </div>

                    {/* 4. Project Outcome */}
                    <div className="p-4 rounded-md bg-[#EEF3F0] border border-[#174C3C]/15">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#174C3C] mb-1 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#174C3C]" />
                        Project Outcome
                      </h4>
                      <p className="text-xs sm:text-sm text-[#242B27] leading-relaxed font-normal">
                        {project.outcome}
                      </p>
                    </div>

                  </div>

                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
