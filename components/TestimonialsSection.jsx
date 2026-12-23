'use client';

import Image from 'next/image';
import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Hubert Senga',
    role: 'Founder, Generation Aid',
    organization: 'Refugee-Led Innovation & Education',
    avatar: '/images/testimonials/hubert.jpg',
    rating: 5,
    quote:
      'Gilbert engineered Generation Aid’s web platform with incredible care and architectural rigor. He delivers ahead of schedule, communicates with transparency, and builds accessible systems our community truly relies on.',
  },
  {
    name: 'Clovis Ombeni',
    role: 'Chairperson, ACWA',
    organization: 'Arise Community Welfare Access',
    avatar: '/images/testimonials/Clovis.jpg',
    rating: 5,
    quote:
      'Gilbert communicated clearly throughout the ACWA project. His technical work and attention to our community mission helped us launch a modern web presence.',
  },
  {
    name: 'Ramazani Mwemedi',
    role: 'CEO, OpenGates',
    organization: 'Youth Empowerment Through Technology',
    avatar: '/images/testimonials/Rama.jpg',
    rating: 5,
    quote:
      'Gilbert delivered our platform ahead of schedule with exceptional polish. His attention to UX detail and proactive communication is rare and refreshing. He is someone who truly cares about the end product.',
  },
  {
    name: 'Fazili Ndarabu',
    role: 'FabLab Manager | STEM Advocate',
    organization: 'Tech Hub & Innovation Laboratory',
    avatar: '/images/testimonials/Fazili.jpg',
    rating: 5,
    quote:
      'Reliable, communicative, and technically sharp. Gilbert ramped up on our codebase faster than anyone we have brought in. He consistently delivers clean architecture and thoughtful code.',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E7E5DC]">
      <div className="editorial-container">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 lg:mb-20 text-center">
          <span className="editorial-eyebrow">
            Collaborator Feedback
          </span>
          <h2 className="editorial-title mb-4">
            Trusted by organizational leaders and founders.
          </h2>
          <p className="editorial-lead">
            Reflections from community directors, founders, and engineering partners on technical delivery, collaboration, and reliability.
          </p>
        </div>

        {/* 4 Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="editorial-card p-6 sm:p-7 flex flex-col justify-between bg-white border border-[#E7E5DC]"
            >
              <div>
                {/* Header Rating & Quote mark */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#D8A94E] text-[#D8A94E]" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#D8D5C8]" />
                </div>

                {/* Quote Text */}
                <p className="text-sm text-[#68716A] italic leading-relaxed mb-6 font-normal">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author Identity */}
              <div className="pt-4 border-t border-[#E7E5DC] flex items-center gap-3">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  width={40}
                  height={40}
                  quality={90}
                  sizes="40px"
                  className="w-10 h-10 rounded-full object-cover border border-[#E7E5DC] shrink-0"
                />
                <div className="overflow-hidden">
                  <h3 className="text-xs font-semibold text-[#242B27] truncate">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-[#174C3C] font-medium truncate">
                    {item.role}
                  </p>
                  <p className="text-[10px] text-[#68716A] truncate">
                    {item.organization}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
