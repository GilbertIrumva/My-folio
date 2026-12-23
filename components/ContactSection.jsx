'use client';

import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  MessageSquare
} from 'lucide-react';
import GithubIcon from '@/components/icons/GithubIcon';
import LinkedinIcon from '@/components/icons/LinkedinIcon';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', message: 'Please complete all required fields (Name, Email, and Message).' });
      return;
    }

    try {
      setIsSubmitting(true);
      setStatus(null);

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong. Please try again or reach out directly.');
      }

      setStatus({
        type: 'success',
        message: data.message || 'Thank you! Your message has been sent successfully. I will get back to you shortly.',
      });
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Unable to submit your message. Please reach out directly via email.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#F7F6F0] border-b border-[#E7E5DC]">
      <div className="editorial-container">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 lg:mb-20 text-center">
          <span className="editorial-eyebrow">
            Initiate Collaboration
          </span>
          <h2 className="editorial-title mb-4">
            Let&apos;s build something meaningful together.
          </h2>
          <p className="editorial-lead">
            Whether you have an upcoming project, need to restructure an existing codebase, require CMS integration, or want to discuss full time roles. Feel free to reach out.
          </p>
        </div>

        {/* 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Contact Channels & Credentials (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="editorial-card p-6 sm:p-8 bg-white border border-[#E7E5DC] shadow-card space-y-6">
              
              {/* Header Visual Note */}
              <div className="p-4 rounded-md bg-[#EEF3F0] border border-[#174C3C]/15 flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#174C3C] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#174C3C] block">
                    Direct & Prompt Communication
                  </span>
                  <p className="text-xs text-[#68716A] leading-relaxed mt-0.5">
                    I review all incoming messages personally and respond within 24 hours.
                  </p>
                </div>
              </div>

              {/* Direct Channels */}
              <div className="space-y-3">
                
                {/* Email Channel */}
                <a
                  href="mailto:gilbertirumva25@gmail.com"
                  className="flex items-center gap-3.5 p-3.5 rounded-md border border-[#E7E5DC] hover:border-[#174C3C] transition-colors group bg-[#F7F6F0]"
                >
                  <div className="w-10 h-10 rounded bg-[#174C3C] flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[10px] text-[#68716A] block uppercase font-bold tracking-wider">
                      Direct Email
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#242B27] group-hover:text-[#174C3C] transition-colors truncate block">
                      gilbertirumva25@gmail.com
                    </span>
                  </div>
                </a>

                {/* Phone Channels */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="tel:+254757003887"
                    className="flex items-center gap-3 p-3 rounded-md border border-[#E7E5DC] hover:border-[#174C3C] transition-colors group bg-[#F7F6F0]"
                  >
                    <div className="w-8 h-8 rounded bg-[#EEF3F0] flex items-center justify-center text-[#174C3C] shrink-0">
                      <Phone className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-[#68716A] block uppercase font-bold tracking-wider">
                        Primary Phone
                      </span>
                      <span className="text-xs font-semibold text-[#242B27] group-hover:text-[#174C3C]">
                        +254 757 003887
                      </span>
                    </div>
                  </a>

                  <a
                    href="tel:+254140449904"
                    className="flex items-center gap-3 p-3 rounded-md border border-[#E7E5DC] hover:border-[#174C3C] transition-colors group bg-[#F7F6F0]"
                  >
                    <div className="w-8 h-8 rounded bg-[#EEF3F0] flex items-center justify-center text-[#174C3C] shrink-0">
                      <Phone className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-[#68716A] block uppercase font-bold tracking-wider">
                        Alternative
                      </span>
                      <span className="text-xs font-semibold text-[#242B27] group-hover:text-[#174C3C]">
                        +254 140 449904
                      </span>
                    </div>
                  </a>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-md border border-[#E7E5DC] bg-[#F7F6F0]">
                  <div className="w-9 h-9 rounded bg-white flex items-center justify-center text-[#174C3C] shrink-0 border border-[#E7E5DC]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#68716A] block uppercase font-bold tracking-wider">
                      Location & Flexibility
                    </span>
                    <span className="text-xs font-medium text-[#242B27]">
                      Nairobi, Kenya &bull; Available for Remote & Hybrid Contracts
                    </span>
                  </div>
                </div>

              </div>

              {/* Social Profiles Grid */}
              <div className="pt-2 border-t border-[#E7E5DC] grid grid-cols-3 gap-2.5">
                <a
                  href="https://github.com/GilbertIrumva"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-md border border-[#E7E5DC] bg-[#F7F6F0] hover:bg-white hover:border-[#174C3C] transition-colors group text-center"
                >
                  <GithubIcon className="w-4 h-4 text-[#242B27] group-hover:text-[#174C3C]" />
                  <span className="text-[11px] font-semibold text-[#242B27]">GitHub</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/gilbert-irumva"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-md border border-[#E7E5DC] bg-[#F7F6F0] hover:bg-white hover:border-[#174C3C] transition-colors group text-center"
                >
                  <LinkedinIcon className="w-4 h-4 text-[#242B27] group-hover:text-[#174C3C]" />
                  <span className="text-[11px] font-semibold text-[#242B27]">LinkedIn</span>
                </a>

                <a
                  href="https://wa.me/254757003887"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-md border border-[#E7E5DC] bg-[#F7F6F0] hover:bg-white hover:border-[#174C3C] transition-colors group text-center"
                >
                  <MessageSquare className="w-4 h-4 text-[#174C3C]" />
                  <span className="text-[11px] font-semibold text-[#242B27]">WhatsApp</span>
                </a>
              </div>

            </div>
          </div>

          {/* Right Column: Interactive Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="editorial-card p-7 sm:p-10 bg-white border border-[#E7E5DC] shadow-card">
              
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#174C3C] block mb-1">
                  Send A Message
                </span>
                <h3 className="font-sans text-2xl font-black text-[#242B27] tracking-tight">
                  Inquire about a project or role
                </h3>
              </div>

              {/* Status Banner */}
              {status && (
                <div
                  className={`p-4 rounded-md mb-6 flex items-start gap-3 border ${
                    status.type === 'success'
                      ? 'bg-[#EEF3F0] border-[#174C3C] text-[#174C3C]'
                      : 'bg-rose-50 border-rose-300 text-rose-800'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#174C3C]" />
                  ) : (
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />
                  )}
                  <p className="text-xs sm:text-sm font-medium leading-relaxed">{status.message}</p>
                </div>
              )}

              {/* Form Element */}
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-[#242B27] mb-2">
                      Your Name <span className="text-[#174C3C]">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Eleanor Vance"
                      className="editorial-input"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#242B27] mb-2">
                      Email Address <span className="text-[#174C3C]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="e.g. eleanor@company.org"
                      className="editorial-input"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[#242B27] mb-2">
                    Message / Project Details <span className="text-[#174C3C]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, timeline, technical requirements, or open role."
                    className="editorial-input resize-y"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary !py-3.5 justify-center cursor-pointer disabled:opacity-50 text-xs uppercase tracking-wider font-semibold"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending Message
                    </span>
                  ) : (
                    <>
                      <span>Submit Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
