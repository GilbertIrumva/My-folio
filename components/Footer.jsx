'use client';

import Link from 'next/link';
import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import GithubIcon from '@/components/icons/GithubIcon';
import LinkedinIcon from '@/components/icons/LinkedinIcon';
import Logo from './Logo';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#10382C] text-[#EFECE2] pt-16 pb-12 border-t border-[#174C3C]">
      <div className="editorial-container">
        
        {/* Main Footer Directory */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Identity Column (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="#home"
              className="inline-flex items-center group focus:outline-none"
              aria-label="Gilbert Irumva Home"
            >
              <Logo variant="dark" />
            </Link>

            <p className="text-sm text-[#AAB8AE] leading-relaxed max-w-sm font-normal">
              Software Developer crafting resilient, accessible web solutions and organizational platforms using Next.js, React, TypeScript, and modern headless CMS integrations.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#AAB8AE] pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#D8A94E]" />
              <span>Based in Nairobi, Kenya &bull; Available for Remote & Hybrid Roles</span>
            </div>

            {/* Social Icons Strip */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://github.com/GilbertIrumva"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded bg-[#174C3C] border border-white/10 flex items-center justify-center text-[#EFECE2] hover:text-[#D8A94E] hover:border-[#D8A94E]/40 transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/gilbert-irumva"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded bg-[#174C3C] border border-white/10 flex items-center justify-center text-[#EFECE2] hover:text-[#D8A94E] hover:border-[#D8A94E]/40 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href="mailto:gilbertirumva25@gmail.com"
                className="w-9 h-9 rounded bg-[#174C3C] border border-white/10 flex items-center justify-center text-[#EFECE2] hover:text-[#D8A94E] hover:border-[#D8A94E]/40 transition-colors"
                aria-label="Direct Email"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href="tel:+254757003887"
                className="w-9 h-9 rounded bg-[#174C3C] border border-white/10 flex items-center justify-center text-[#EFECE2] hover:text-[#D8A94E] hover:border-[#D8A94E]/40 transition-colors"
                aria-label="Primary Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links Column (3 cols) */}
          <div className="md:col-span-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D8A94E] block mb-4">
              Navigation
            </span>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-[#AAB8AE] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Inquiries & Resume (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D8A94E] block mb-4">
              Contact & Documents
            </span>
            <p className="text-xs text-[#AAB8AE] leading-relaxed">
              Available for full time frontend and software engineering roles, freelance organizational projects, and technical consulting.
            </p>

            <div className="space-y-2">
              <a
                href="mailto:gilbertirumva25@gmail.com"
                className="block text-xs font-semibold text-white hover:text-[#D8A94E] transition-colors"
              >
                gilbertirumva25@gmail.com
              </a>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D8A94E] hover:underline pt-1"
              >
                <span>Download Curriculum Vitae (PDF)</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Utility Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#AAB8AE]">
          <p>
            &copy; {new Date().getFullYear()} Gilbert Irumva. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <span>Nairobi, Kenya</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#EFECE2] hover:text-[#D8A94E] transition-colors"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4 text-[#D8A94E]" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
