'use client';

import Image from 'next/image';
import { Download, Calendar, ArrowRight, FileText, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function ResumeSection() {
  return (
    <section id="resume" className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E7E5DC]">
      <div className="editorial-container">
        
        {/* Standout Editorial Dark Forest Card */}
        <div className="bg-[#10382C] rounded-lg p-8 sm:p-12 lg:p-16 text-[#EFECE2] relative overflow-hidden border border-[#174C3C] shadow-editorial-elevation">
          
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D8A94E]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
            
            {/* Visual on Left: Certificate (5 cols) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-lg overflow-hidden border border-white/20 bg-white/5 backdrop-blur-sm shadow-xl">
                <div className="relative aspect-[4/3] w-full bg-[#0D2E24] p-3 flex items-center justify-center">
                  <Image
                    src="/images/paer8 certificate.png"
                    alt="University of Helsinki Full Stack GraphQL Certificate of Completion awarded to Gilbert Irumva"
                    fill
                    quality={90}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-contain rounded"
                  />
                </div>
                <div className="p-4 bg-[#0A241C] border-t border-white/10 flex items-center gap-3">
                  <div className="w-9 h-9 rounded bg-[#D8A94E] flex items-center justify-center text-[#10382C] shrink-0 font-bold">
                    <FileText className="w-5 h-5 text-[#10382C]" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white uppercase tracking-wider">
                      University of Helsinki
                    </span>
                    <span className="text-[11px] text-[#AAB8AE]">
                      Full Stack Open GraphQL Certificate of Completion
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content & Actions on Right (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="editorial-eyebrow-accent">
                  Career Readiness & Roles
                </span>
                <h2 className="font-sans text-2xl sm:text-3xl lg:text-[38px] font-black text-white tracking-tight leading-tight">
                  Ready for high impact software engineering roles.
                </h2>
              </div>

              <p className="text-base sm:text-lg text-[#D5DDD7] font-normal leading-relaxed">
                Currently exploring <strong className="text-white font-semibold">Software Developer</strong>, <strong className="text-white font-semibold">Front End Developer</strong>, and <strong className="text-white font-semibold">Full Stack Engineer</strong> roles with mission driven organizations, SaaS products, and digital agencies. Based in Nairobi, Kenya, available for worldwide remote and hybrid contracts.
              </p>

              {/* Strengths Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#D5DDD7] pt-2">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D8A94E] shrink-0" />
                  <span>Next.js, React & TypeScript expertise</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D8A94E] shrink-0" />
                  <span>Sanity CMS & Resend API integrations</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D8A94E] shrink-0" />
                  <span>OpenGates community leadership</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D8A94E] shrink-0" />
                  <span>Node.js, Express & RESTful architectures</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href="/resume.pdf"
                  download
                  className="btn-accent text-xs uppercase tracking-wider font-semibold"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume (PDF)</span>
                </a>

                <a
                  href="https://scheduler.zoom.us/gilbert-irumva/portfolio-intro-call"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-white-outline text-xs uppercase tracking-wider font-semibold"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Intro Call</span>
                </a>

                <Link
                  href="#contact"
                  className="text-xs font-semibold text-[#D8A94E] hover:text-white px-3 py-2 transition-colors flex items-center gap-1.5 uppercase tracking-wider"
                >
                  <span>Send A Message</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
