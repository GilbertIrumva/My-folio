'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';

const IMAGES = [
  '/Gilbert.jpg',
  '/images/home sliding/1789286131111.jpg',
  '/images/home sliding/IMG-20260609-WA0004-1-1.jpg',
  '/images/home sliding/IMG_20260912_141040.jpg',
  '/images/home sliding/IMG-20260929-WA0002.jpg',
  '/images/home sliding/IMG-20250524-WA0004.jpg',
];

const HIGHLIGHTS = [
  { label: 'Engineering Experience', value: '3+ Years', detail: 'Web Apps & Digital Platforms' },
  { label: 'Client Platforms', value: 'Production', detail: 'NGO, SaaS & Community Systems' },
  { label: 'Community Leadership', value: 'OpenGates', detail: 'Community Relations' },
  { label: 'Location & Availability', value: 'Nairobi, Kenya', detail: 'Open for Remote & Contract Roles' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden border-b border-[#242B27]/20">
      {/* Full-Width Background Image with Framer Motion Crossfade */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={currentIndex}
            src={IMAGES[currentIndex]}
            alt="Gilbert Irumva"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="eager"
          />
        </AnimatePresence>

        {/* Editorial Contrast Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1411]/95 via-[#0d1411]/80 to-[#0d1411]/65 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1411] via-transparent to-[#0d1411]/50 z-10" />
      </div>

      {/* Main Content Box with Framer Motion Stagger */}
      <div className="relative z-20 editorial-container pt-16 pb-12 lg:pt-24 lg:pb-16 flex-1 flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto space-y-6 text-center"
        >
          {/* Eyebrow Tag */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-white/10 text-emerald-400 border border-white/15 backdrop-blur-md">
              Software Developer & Front End Developer
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#FAF4E8]/15 text-[#F2C96D] border border-[#D8A94E]/40 backdrop-blur-md">
              Open for Opportunities
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-sans text-4xl sm:text-6xl lg:text-[70px] font-black text-white leading-[1.02] sm:leading-[0.96] tracking-tighter drop-shadow-md"
          >
            Designing and building resilient, purpose-driven digital solutions.
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-gray-200 font-normal leading-relaxed max-w-2xl mx-auto drop-shadow"
          >
            Hello, I am <strong className="text-white font-bold">Gilbert Irumva</strong>, a software developer based in Nairobi, Kenya. I build modern, accessible web applications and organizational platforms using Next.js, React, TypeScript, and cloud services.
          </motion.p>

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="#projects"
                className="px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs uppercase tracking-wider font-bold transition-colors inline-flex items-center gap-2 shadow-lg shadow-emerald-900/40 group"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="#contact"
                className="px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 text-xs uppercase tracking-wider font-bold backdrop-blur-md transition-colors inline-flex items-center gap-2"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.a
              whileHover={{ x: 3 }}
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-1.5 text-xs font-bold font-mono uppercase tracking-wider text-emerald-300 hover:text-white px-3 py-2 transition-colors"
            >
              <span>Resume (PDF)</span>
            </motion.a>
          </motion.div>

          {/* Value Statement */}
          <motion.div variants={itemVariants} className="pt-2 flex items-center justify-center gap-2.5 text-xs text-gray-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />

          </motion.div>
        </motion.div>
      </div>

      {/* Highlights Bar at bottom with Staggered Framer Motion */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="relative z-20 border-t border-white/15 bg-black/45 backdrop-blur-md py-6"
      >
        <div className="editorial-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + idx * 0.1, duration: 0.5 }}
                className="border-l-2 border-emerald-400 pl-4 sm:pl-5"
              >
                <span className="block text-[11px] uppercase tracking-wider font-mono text-gray-400 font-bold mb-1">
                  {item.label}
                </span>
                <span className="block text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {item.value}
                </span>
                <span className="block text-xs text-gray-300 mt-0.5 font-normal">
                  {item.detail}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
