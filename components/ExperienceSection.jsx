'use client';

import { Calendar, CheckCircle2 } from 'lucide-react';

const EXPERIENCES = [
  {
    period: '2024 to Present',
    role: 'Full Stack and Front End Developer',
    organization: 'Independent & Client Product Engineering',
    location: 'Nairobi, Kenya &bull; Remote / Worldwide',
    summary:
      'Designing, developing, and deploying production web applications and digital platforms for organizations, non-profits, and founders.',
    coreHighlights: [
      {
        title: 'Organizational Website Development',
        detail:
          'Engineered complete web platforms for organizations including ACWA Africa and Generation Aid, focusing on mobile responsiveness and performance across regions with limited connectivity.',
      },
      {
        title: 'Existing Codebase Restructuring',
        detail:
          'Audited and refactored legacy React codebases into modular Next.js and TypeScript architectures, cutting unnecessary dependencies and improving maintainability.',
      },
      {
        title: 'Headless CMS Integration',
        detail:
          'Structured custom Sanity CMS schemas and studio dashboards, enabling client teams to publish articles, program updates, and resources autonomously.',
      },
      {
        title: 'Email Service Integration',
        detail:
          'Integrated Resend API for transactional message routing, inquiry forms, and automated notifications with strict payload validation and error handling.',
      },
      {
        title: 'Production Deployments & Cloud Configuration',
        detail:
          'Configured CI/CD deployment pipelines, DNS routing, and environment configurations on Vercel and Render for reliable releases with minimal interruption.'
      },
      {
        title: 'Client & Organizational Collaboration',
        detail:
          'Collaborated closely with executive directors, project coordinators, and stakeholders to translate operational needs into technical specifications and user journeys.',
      },
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Sanity CMS', 'Resend', 'Node.js', 'Vercel', 'Tailwind CSS'],
  },
  {
    period: '2023',
    role: 'Front End Developer',
    organization: 'Digital Product Team',
    location: 'Nairobi, Kenya',
    summary:
      'Engineered responsive, accessible front end interfaces and integrated RESTful APIs for digital web applications.',
    coreHighlights: [
      {
        title: 'UI Modularization',
        detail:
          'Refactored legacy UI components into reusable React design systems adhering to strict WCAG accessibility guidelines.',
      },
      {
        title: 'API Integration',
        detail:
          'Integrated RESTful backend endpoints with optimistic UI updates, input validation, and graceful error states.',
      },
    ],
    techStack: ['React', 'JavaScript (ES6+)', 'Tailwind CSS', 'REST APIs', 'Git'],
  },
  {
    period: '2022 to 2023',
    role: 'Software Developer Intern',
    organization: 'Engineering Internship Program',
    location: 'Nairobi, Kenya',
    summary:
      'Developed foundational software engineering discipline across agile sprints, unit testing, and team documentation.',
    coreHighlights: [
      {
        title: 'Sprint Delivery',
        detail:
          'Resolved UI bugs, implemented minor features, and supported continuous release cycles with verified QA test cases.',
      },
      {
        title: 'Documentation',
        detail:
          'Authored setup guides and component documentation to streamline local developer onboarding.',
      },
    ],
    techStack: ['JavaScript', 'HTML5 & CSS3', 'Git', 'Agile / Scrum'],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 lg:py-28 bg-[#F7F6F0] border-b border-[#E7E5DC]">
      <div className="editorial-container">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 lg:mb-20 text-center">
          <span className="editorial-eyebrow">
            Career & Development Experience
          </span>
          <h2 className="editorial-title mb-4">
            Demonstrated engineering experience in the field.
          </h2>
          <p className="editorial-lead">
            A chronological timeline of website development, codebase restructuring, headless CMS implementations, and organizational collaboration.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-[#D8D5C8] ml-3 sm:ml-6 md:ml-8 space-y-12 lg:space-y-16">
          {EXPERIENCES.map((exp) => (
            <div key={`${exp.period}-${exp.role}`} className="relative pl-6 sm:pl-10 md:pl-12 group">
              
              {/* Timeline Node */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-[#174C3C] group-hover:bg-[#174C3C] transition-colors shadow-sm" />

              {/* Experience Card */}
              <div className="editorial-card p-6 sm:p-8 lg:p-9 bg-white shadow-card">
                
                {/* Header Strip */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4 pb-4 border-b border-[#E7E5DC]">
                  <div className="text-center">
                    <h3 className="font-sans text-xl sm:text-2xl font-black text-[#242B27] tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-[#174C3C] mt-0.5">
                      {exp.organization}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174C3C] bg-[#EEF3F0] px-3 py-1 rounded-full border border-[#174C3C]/15">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 text-xs text-[#68716A] bg-[#F7F6F0] px-2.5 py-1 rounded border border-[#E7E5DC]"
                      dangerouslySetInnerHTML={{ __html: exp.location }}
                    />
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm sm:text-base text-[#68716A] leading-relaxed mb-6 font-normal">
                  {exp.summary}
                </p>

                {/* Core Highlights */}
                <div className="space-y-3.5 mb-6">
                  {exp.coreHighlights.map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-[#174C3C] shrink-0 mt-1" />
                      <div>
                        <strong className="text-xs sm:text-sm font-semibold text-[#242B27] block">
                          {item.title}:
                        </strong>
                        <span className="text-xs sm:text-sm text-[#68716A] leading-relaxed">
                          {item.detail}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#E7E5DC]">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium rounded bg-[#F7F6F0] text-[#174C3C] border border-[#E7E5DC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
