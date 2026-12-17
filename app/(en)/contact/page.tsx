'use client';

import { FaqSection } from '@/components/FaqSection';
import { useState } from 'react';
import Link from 'next/link';
import {
  Mail,
  Send,
  CheckCircle2,
  MapPin,
  Building2,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  Clock,
  User,
  ArrowRight,
} from 'lucide-react';
import { toast } from 'sonner';

const questions = [
  {
    question: "What details help the team troubleshoot a file conversion?",
    answer: "Include the tool name, device, browser, original file type, approximate size and the error message. Describe what you expected and what happened. Remove names, account numbers and private links.",
  },
  {
    question: "Should I send my PDF, passport photo or password to support?",
    answer: "No. Describe the problem without sending the document or password. If a particular layout matters, explain it using an example with invented names and numbers.",
  },
  {
    question: "How can I contact FileZenith if the form fails?",
    answer: "Email contact@filezenith.com with a short subject naming the tool. Include the time of the failed attempt and any error message. Leave sensitive file contents out of the email.",
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', website: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill out all required fields.');
      return;
    }

    setIsSending(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          website: formData.website,
        }),
      });

      const data = (await res.json()) as { success?: boolean; error?: string };

      if (!res.ok || !data.success) {
        toast.error(data.error || 'Your message could not be sent. Please email contact@filezenith.com.');
        return;
      }

      setSubmitted(true);
      toast.success('Thank you! Your message has been sent successfully.');
    } catch {
      toast.error('Network error. Please email contact@filezenith.com instead.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-8 sm:space-y-12 text-[#474542]">
      {/* App Header Banner */}
      <section className="space-y-4 p-6 sm:p-10 rounded-[16px] bg-white border border-[#e6e3dd] text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#f5f4f1] text-[#242322] text-xs font-semibold border border-[#e6e3dd]">
          <Mail className="w-3.5 h-3.5 text-[#242322]" />
          <span>Support &amp; Help Center</span>
        </div>
        <span className="fz-eyebrow block">Direct Contact Desk</span>
        <h1 className="fz-display text-3xl sm:text-5xl text-[#242322]">
          Contact Support &amp; Developer Team
        </h1>
        <p className="text-xs sm:text-sm text-[#474542] leading-relaxed max-w-xl mx-auto">
          FileZenith is engineered and operated by <strong className="text-[#242322]">Snab Innovations</strong> (Snab Studio). Have a technical question, preset request, or feedback? We are here to help.
        </p>
      </section>

      {/* Main Unified 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        {/* Left Column: Unified Studio & Contact Info Card (lg:col-span-5) */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-[14px] bg-white border border-[#e6e3dd] flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            {/* Header info */}
            <div className="space-y-1.5 border-b border-[#e6e3dd] pb-5">
              <div className="flex items-center gap-2 fz-eyebrow">
                <Building2 className="w-4 h-4 text-[#b8322c] shrink-0" />
                <span>Parent Engineering Studio</span>
              </div>
              <h2 className="fz-display text-xl text-[#242322]">Snab Innovations</h2>
              <p className="text-xs text-[#5c5955] leading-relaxed">
                Independent software engineering studio building fast, browser-first web utilities.
              </p>
            </div>

            {/* Direct Email Support */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5c5955]">
                General Support &amp; Feedback
              </span>
              <div className="flex items-center gap-3 p-3.5 rounded-[12px] bg-[#f5f4f1] border border-[#e6e3dd]">
                <div className="w-9 h-9 rounded-[8px] bg-[#242322] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <a
                    href="mailto:contact@filezenith.com"
                    className="text-xs sm:text-sm font-semibold text-[#242322] hover:underline truncate block"
                  >
                    contact@filezenith.com
                  </a>
                  <div className="flex items-center gap-1 text-[10px] text-[#5c5955] font-medium pt-0.5">
                    <Clock className="w-3 h-3 text-[#5c5955]" />
                    <span>Response within 24 business hours</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Executive & Founder Desk */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5c5955]">
                Executive &amp; Founder Inquiries
              </span>
              <div className="flex items-center gap-3 p-3.5 rounded-[12px] bg-[#f5f4f1] border border-[#e6e3dd]">
                <div className="w-9 h-9 rounded-[8px] bg-[#242322] text-white flex items-center justify-center shrink-0 font-bold text-xs">
                  AP
                </div>
                <div className="min-w-0 flex-1">
                  <a
                    href="mailto:aaradhya@snab.co.in"
                    className="text-xs sm:text-sm font-semibold text-[#242322] hover:underline truncate block"
                  >
                    aaradhya@snab.co.in
                  </a>
                  <div className="flex items-center gap-1 text-[10px] text-[#5c5955] font-medium pt-0.5">
                    <span>Aaradhya Pathak (Founder &amp; Lead Architect)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Address */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5c5955]">
                Physical Headquarters
              </span>
              <div className="flex items-center gap-3 p-3.5 rounded-[12px] bg-[#f5f4f1] border border-[#e6e3dd]">
                <div className="w-9 h-9 rounded-[8px] bg-[#242322] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#242322] leading-snug">
                    Nashik, Maharashtra, India (PIN: 422005)
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Nashik%2C%20Maharashtra"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#242322] hover:underline pt-0.5"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Meet Founder & Team Link */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5c5955]">
                Human Accountability &amp; Team
              </span>
              <Link
                href="/about"
                className="flex items-center justify-between p-3.5 rounded-[12px] bg-[#f5f4f1] hover:bg-[#e6e3dd] border border-[#e6e3dd] transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-[8px] bg-[#242322] text-white flex items-center justify-center font-bold text-xs shrink-0">
                    AP
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#242322] block">
                      Aaradhya Pathak
                    </span>
                    <span className="text-[10px] text-[#5c5955] font-medium">Founder &amp; Lead Architect</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#5c5955] group-hover:translate-x-1 group-hover:text-[#242322] transition-all" />
              </Link>
            </div>
          </div>

          {/* Data Notice Footer Note */}
          <div className="flex items-center gap-2 text-xs text-[#242322] font-medium bg-[#f5f4f1] p-3.5 rounded-[12px] border border-[#e6e3dd]">
            <ShieldCheck className="w-4 h-4 text-[#15803d] shrink-0" aria-hidden="true" />
            <span>
              Support messages submitted below are delivered to our contact endpoint for reply; files in core browser tools are not uploaded to FileZenith storage servers.
            </span>
          </div>
        </div>

        {/* Right Column: Contact Form (lg:col-span-7) */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-[14px] bg-white border border-[#e6e3dd] flex flex-col justify-center">
          {submitted ? (
            <div className="p-6 sm:p-10 rounded-[12px] bg-[#f5f4f1] border border-[#e6e3dd] text-center space-y-4 my-auto">
              <div className="w-14 h-14 rounded-full bg-white border border-[#e6e3dd] text-[#15803d] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="fz-display text-2xl text-[#242322]">Message Sent Successfully!</h2>
              <p className="text-xs sm:text-sm text-[#474542] max-w-md mx-auto leading-relaxed">
                Thank you for contacting FileZenith and Snab Innovations. Our developer team will review your message and respond directly to your email shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="fz-btn-primary px-6 py-3 text-xs cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <h2 className="fz-display text-lg text-[#242322]">Send Us a Direct Message</h2>
                <p className="text-xs text-[#5c5955]">
                  Fill out the form below and we will get back to you within 24–48 hours.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#242322]">Your Name *</label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-[8px] border border-[#e6e3dd] bg-[#faf9f7] text-xs font-medium text-[#242322] placeholder:text-[#5c5955] focus:outline-none focus:bg-white focus:border-[#242322] transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#242322]">Email Address *</label>
                  <input
                    type="email"
                    required
                    maxLength={200}
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-[8px] border border-[#e6e3dd] bg-[#faf9f7] text-xs font-medium text-[#242322] placeholder:text-[#5c5955] focus:outline-none focus:bg-white focus:border-[#242322] transition-colors"
                  />
                </div>
              </div>

              {/* Honeypot — hidden from humans, catches naive bots. */}
              <div className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#242322]">Subject</label>
                <input
                  type="text"
                  maxLength={200}
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Feature request, bug report, or partnership"
                  className="w-full px-4 py-3 rounded-[8px] border border-[#e6e3dd] bg-[#faf9f7] text-xs font-medium text-[#242322] placeholder:text-[#5c5955] focus:outline-none focus:bg-white focus:border-[#242322] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#242322]">Message *</label>
                <textarea
                  required
                  rows={5}
                  maxLength={5000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your issue, feature suggestion, or question in detail..."
                  className="w-full px-4 py-3 rounded-[8px] border border-[#e6e3dd] bg-[#faf9f7] text-xs font-medium text-[#242322] placeholder:text-[#5c5955] focus:outline-none focus:bg-white focus:border-[#242322] resize-none transition-colors"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSending}
                  className="fz-btn-primary w-full sm:w-auto px-7 py-3.5 text-xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSending ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
                <p className="text-[11px] text-[#5c5955] mt-3 leading-relaxed">
                  We only use your details to reply to this enquiry. See our{' '}
                  <Link href="/privacy" className="underline underline-offset-4 font-semibold text-[#242322]">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
      <FaqSection items={questions} />
    </main>
  );
}
