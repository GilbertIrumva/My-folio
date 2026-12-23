'use client';

import { Layout, Server, Wrench, CheckCircle2 } from 'lucide-react';

const SKILL_GROUPS = [
  {
    category: 'Frontend',
    icon: Layout,
    description:
      'Crafting responsive, accessible user interfaces with clean component hierarchy, fast client rendering, and semantic markup.',
    skills: [
      { name: 'React', detail: 'Component architecture, state hooks, and modular UI' },
      { name: 'Next.js', detail: 'App Router, Server Components & SEO optimization' },
      { name: 'JavaScript', detail: 'Modern ES6+ syntax, async logic & DOM handling' },
      { name: 'TypeScript', detail: 'Strong typing, interfaces & compile-time safety' },
      { name: 'HTML5', detail: 'Semantic structure, accessibility standards & forms' },
      { name: 'CSS3', detail: 'Tailwind CSS, responsive layouts & CSS variables' },
    ],
  },
  {
    category: 'Backend and Integration',
    icon: Server,
    description:
      'Connecting server logic, headless content systems, transactional email delivery, and secure RESTful endpoints.',
    skills: [
      { name: 'Node.js', detail: 'Server runtime, modular backend logic & npm scripts' },
      { name: 'Express.js', detail: 'RESTful API routing, middleware & error handling' },
      { name: 'REST APIs', detail: 'HTTP endpoints, payload validation & JSON standards' },
      { name: 'Sanity CMS', detail: 'Content schemas, studio customization & GROQ' },
      { name: 'Resend', detail: 'Transactional email API, contact routing & alerts' },
    ],
  },
  {
    category: 'Tools and Deployment',
    icon: Wrench,
    description:
      'Version control discipline, automated cloud hosting, staging environments, and continuous delivery pipelines.',
    skills: [
      { name: 'Git', detail: 'Branching strategies, clean commit history & merges' },
      { name: 'GitHub', detail: 'Code review, pull requests & repository management' },
      { name: 'Vercel', detail: 'Edge deployment, environment vars & Next.js hosting' },
      { name: 'Render', detail: 'Node.js services, web services & cloud hosting' },
      { name: 'CI/CD Fundamentals', detail: 'Automated build checks, previews & releases' },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 lg:py-28 bg-[#F7F6F0] border-b border-[#E7E5DC]">
      <div className="editorial-container">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto mb-16 text-center">
          <span className="editorial-eyebrow">
            Technical Proficiency
          </span>
          <h2 className="editorial-title mb-4">
            Curated skills verified through production delivery.
          </h2>
          <p className="editorial-lead">
            A focused toolkit honed through building organizational web platforms, integrating headless CMS workflows, and deploying reliable digital solutions.
          </p>
        </div>

        {/* 3 Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SKILL_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.category}
                className="editorial-card p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3.5 mb-5 pb-5 border-b border-[#E7E5DC]">
                    <div className="w-12 h-12 rounded bg-[#EEF3F0] flex items-center justify-center text-[#174C3C] border border-[#174C3C]/10 shrink-0">
                      <Icon className="w-6 h-6" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="font-sans text-xl font-black text-[#242B27] tracking-tight">
                        {group.category}
                      </h3>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#4F6C56]">
                        {group.skills.length} Core Capabilities
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#68716A] leading-relaxed mb-6 font-normal">
                    {group.description}
                  </p>

                  {/* Skills List */}
                  <div className="space-y-3">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-3 rounded-md bg-[#F7F6F0] border border-[#E7E5DC] flex items-start gap-3 transition-colors hover:bg-white hover:border-[#174C3C]/30"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#174C3C] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-sm font-bold text-[#242B27] block leading-snug tracking-tight">
                            {skill.name}
                          </span>
                          <span className="text-xs text-[#68716A] leading-tight block mt-0.5">
                            {skill.detail}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom note */}
                <div className="pt-6 mt-6 border-t border-[#E7E5DC] flex items-center justify-between text-[11px] font-mono font-bold uppercase text-[#68716A]">
                  <span>Applied in active projects</span>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
