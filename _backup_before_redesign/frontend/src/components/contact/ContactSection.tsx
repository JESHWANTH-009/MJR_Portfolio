import React, { useState } from 'react';
import { CheckCircle2, FileDown, Github, Linkedin, Mail, Send, AlertCircle } from 'lucide-react';
import { PROFILE_CONFIG } from '@/data/portfolioData';
import { submitContactForm } from '@/services/api/client';
import { SectionHeader } from '@/components/ui/SectionHeader';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [inquiryType, setInquiryType] = useState<
    'recruiting' | 'freelance' | 'collaboration' | 'general'
  >('recruiting');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Please fill in your name, email, and message.');
      return;
    }

    setStatus('submitting');
    setFeedback('');
    try {
      const res = await submitContactForm({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim() || 'Portfolio Inquiry',
        inquiry_type: inquiryType,
        message: message.trim(),
      });
      setStatus('success');
      setFeedback(res.message || 'Your message has been delivered.');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error
          ? err.message
          : 'Could not reach the backend. Please email MJ directly.'
      );
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Contact"
        title="Let's Build Intelligent Systems Together"
        description="Open to Generative AI engineering roles, technical consulting, and impactful collaborations."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Direct Channels & CTAs */}
        <div className="space-y-4 lg:col-span-5">
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="font-display text-lg font-semibold text-ink-primary">
              Direct Channels
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={`mailto:${PROFILE_CONFIG.links.email}`}
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-navy-950/60 px-4 py-3 text-ink-secondary transition hover:border-cyan-accent/40 hover:text-ink-primary"
              >
                <Mail className="h-4 w-4 text-cyan-accent" />
                <span>{PROFILE_CONFIG.links.email}</span>
              </a>
              <a
                href={PROFILE_CONFIG.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-navy-950/60 px-4 py-3 text-ink-secondary transition hover:border-cyan-accent/40 hover:text-ink-primary"
              >
                <Linkedin className="h-4 w-4 text-cyan-accent" />
                <span>LinkedIn Profile</span>
              </a>
              <a
                href={PROFILE_CONFIG.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-navy-950/60 px-4 py-3 text-ink-secondary transition hover:border-cyan-accent/40 hover:text-ink-primary"
              >
                <Github className="h-4 w-4 text-cyan-accent" />
                <span>GitHub Repositories</span>
              </a>
              <a
                href={PROFILE_CONFIG.links.resumeUrl}
                download
                className="flex items-center gap-3 rounded-xl border border-electric/30 bg-electric/10 px-4 py-3 font-medium text-electric-bright transition hover:bg-electric/20"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <h4 className="font-display text-sm font-semibold text-cyan-accent">
              Collaboration &amp; Hiring
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              Whether you are hiring a Generative AI Engineer for RAG/Agent systems or scoping a freelance AI product build, use the form to send details directly.
            </p>
          </div>
        </div>

        {/* Right: Validated Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="glass-panel space-y-4 rounded-2xl p-6 lg:col-span-7"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-ink-secondary">
                Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-navy-950/80 px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-cyan-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-ink-secondary">
                Email *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-navy-950/80 px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-cyan-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-type" className="block text-xs font-medium text-ink-secondary">
                Inquiry Type
              </label>
              <select
                id="contact-type"
                value={inquiryType}
                onChange={(e) =>
                  setInquiryType(
                    e.target.value as 'recruiting' | 'freelance' | 'collaboration' | 'general'
                  )
                }
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-navy-950/80 px-3.5 py-2.5 text-sm text-ink-primary focus:border-cyan-accent focus:outline-none"
              >
                <option value="recruiting">Full-Time Opportunity</option>
                <option value="freelance">Freelance / Consulting</option>
                <option value="collaboration">Technical Collaboration</option>
                <option value="general">General Inquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-medium text-ink-secondary">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project or role details"
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-navy-950/80 px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-cyan-accent focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-ink-secondary">
              Message *
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell MJ about the opportunity, timeline, or AI engineering challenge..."
              className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-navy-950/80 px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-cyan-accent focus:outline-none"
            />
          </div>

          {status === 'success' && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{feedback}</span>
            </div>
          )}

          {status === 'error' && (
            <div className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{feedback}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric to-cyan-accent px-6 py-3 text-sm font-semibold text-obsidian transition hover:opacity-90 disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            {status === 'submitting' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
};
