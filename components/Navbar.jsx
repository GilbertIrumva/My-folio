'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import Logo from './Logo';
import { useTheme } from '../src/hooks/useTheme';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 160;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F7F6F0]/95 backdrop-blur-md border-b border-[#E7E5DC] shadow-[0_4px_20px_-4px_rgba(36,43,39,0.06)] py-3'
          : 'bg-[#F7F6F0] border-b border-[#E7E5DC]/60 py-4 lg:py-5'
      }`}
    >
      <div className="editorial-container">
        <div className="flex items-center justify-between">
          
          {/* Identity / Logo */}
          <Link
            href="#home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C] rounded-md"
            aria-label="Gilbert Irumva Home"
          >
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative py-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#174C3C] ${
                    isActive
                      ? 'text-[#174C3C] font-semibold'
                      : 'text-[#68716A] hover:text-[#242B27]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#174C3C] rounded-full transition-all" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTA, Theme Toggle & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-md border border-[#E7E5DC] bg-white text-[#174C3C] shadow-sm transition-all hover:border-[#174C3C] hover:bg-[#F7F6F0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C]"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            <Link
              href="#contact"
              className="hidden sm:inline-flex btn-primary !py-2.5 !px-5 text-xs uppercase tracking-wider font-semibold"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-md border border-[#E7E5DC] bg-white text-[#242B27] hover:bg-[#F7F6F0] focus:outline-none focus:ring-2 focus:ring-[#174C3C]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#174C3C]" /> : <Menu className="w-5 h-5 text-[#242B27]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F7F6F0] border-t border-[#E7E5DC] px-6 py-6 shadow-xl animate-fade-in">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-md text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-white text-[#174C3C] font-semibold border-l-4 border-[#174C3C] shadow-sm'
                      : 'text-[#68716A] hover:bg-white/60 hover:text-[#242B27]'
                  }`}
                >
                  <span>{link.label}</span>

                </Link>
              );
            })}
            <div className="pt-4 mt-3 border-t border-[#E7E5DC]">
              <Link
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full btn-primary !py-3 justify-center text-xs uppercase tracking-wider font-semibold"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
