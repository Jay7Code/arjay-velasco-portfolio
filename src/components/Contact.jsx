import React, { useState } from 'react';
import {
  Mail,
  Linkedin,
  MapPin,
  Copy,
  Check,
  Send,
  ExternalLink,
  Download,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { contactConfig, profileData } from '../data/portfolioData';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ state: 'idle', text: '' });

  const hasEndpoint = Boolean(contactConfig.formEndpoint && contactConfig.formEndpoint.trim());

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const buildFormattedBody = () => {
    return [
      `Name: ${formState.name || 'Not specified'}`,
      `Email: ${formState.email || 'Not specified'}`,
      '',
      formState.message || '',
    ].join('\n');
  };

  const handleCopyFormattedMessage = async () => {
    try {
      const fullText = `To: ${contactConfig.email}\nSubject: ${
        formState.subject || 'IT Opportunity Inquiry'
      }\n\n${buildFormattedBody()}`;
      await navigator.clipboard.writeText(fullText);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setSubmitStatus({
        state: 'error',
        text: 'Please fill in your name, email address, and message.',
      });
      return;
    }

    if (hasEndpoint) {
      setSubmitStatus({ state: 'submitting', text: 'Sending message...' });
      try {
        const res = await fetch(contactConfig.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formState),
        });
        if (!res.ok) throw new Error('Request failed');
        setSubmitStatus({
          state: 'success',
          text: 'Thank you. Your message has been sent.',
        });
        setFormState({ name: '', email: '', subject: '', message: '' });
      } catch {
        setSubmitStatus({
          state: 'error',
          text: `Could not reach the form service. Please email ${contactConfig.email} directly.`,
        });
      }
      return;
    }

    // No external backend configured: launch pre-filled email client cleanly
    const subject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim()}`
    );
    const body = encodeURIComponent(buildFormattedBody());
    window.location.href = `mailto:${contactConfig.email}?subject=${subject}&body=${body}`;
    setSubmitStatus({
      state: 'info',
      text: 'Opening your default email client with your message pre-filled. You can also copy the formatted message or email address directly.',
    });
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="08 // Contact"
          title="Get in Touch"
          subtitle="Available for entry-level IT Support, Helpdesk, Desktop Support, IT Associate, and Technical Support opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b1220]">
              <p className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Direct Channels
              </p>

              <div className="mt-4 space-y-3">
                {/* Email Card */}
                <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Email
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-cyan-300"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${contactConfig.email}`}
                    className="mt-1.5 block break-all text-sm font-semibold text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-cyan-400"
                  >
                    {contactConfig.email}
                  </a>
                </div>

                {/* LinkedIn Card */}
                <a
                  href={contactConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/80 p-3.5 transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-cyan-500/40"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        LinkedIn
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {contactConfig.linkedinLabel}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>

                {/* Location Card */}
                <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Location
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                    {contactConfig.location}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                <a
                  href={profileData.resumeUrl}
                  download={profileData.resumeFileName}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-cyan-500/50 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume (PDF)
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Message / Email Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b1220]"
              noValidate
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {hasEndpoint ? 'Send a Message' : 'Compose Email Inquiry'}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {hasEndpoint
                      ? 'Submit directly using the form below.'
                      : `Prepares an email directly to ${contactConfig.email} in your mail app.`}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Recruiter or Hiring Manager"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="Entry-Level IT Support / Helpdesk Opportunity"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Share role details, interview schedule, or questions..."
                  className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              {submitStatus.text && (
                <div
                  role="status"
                  className={`mt-4 rounded-lg border px-3.5 py-2.5 text-xs ${
                    submitStatus.state === 'error'
                      ? 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                      : submitStatus.state === 'success'
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-800 dark:text-cyan-200'
                  }`}
                >
                  {submitStatus.text}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitStatus.state === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 dark:bg-cyan-600 dark:hover:bg-cyan-500"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {hasEndpoint ? 'Send Message' : 'Open in Email Client'}
                </button>

                {!hasEndpoint && (
                  <button
                    type="button"
                    onClick={handleCopyFormattedMessage}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                        Copied Message
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Formatted Message
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
