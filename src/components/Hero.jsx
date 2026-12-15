import React from 'react';
import {
  ArrowRight,
  Download,
  Mail,
  Linkedin,
  Github,
  MapPin,
  GraduationCap,
  Briefcase,
  Cpu,
  Network,
  Code2,
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function Hero() {
  const hasGithub = Boolean(profileData.githubUrl && profileData.githubUrl.trim());

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-tech-grid dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Identity & Value Proposition */}
          <div className="lg:col-span-7">
            {/* Availability Status Pill */}
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profileData.availabilityBadge}
            </div>

            <p className="font-mono text-sm font-medium tracking-wide text-cyan-700 dark:text-cyan-400">
              {profileData.name}
            </p>

            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
              {profileData.headline}
            </h1>

            <p className="mt-3 text-base font-medium text-slate-700 sm:text-lg dark:text-slate-300">
              {profileData.supportingHeadline}
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              {profileData.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:bg-cyan-600 dark:hover:bg-cyan-500"
              >
                View My Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profileData.resumeUrl}
                download={profileData.resumeFileName}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-cyan-500/60 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-cyan-500/60 dark:hover:text-cyan-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download My Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-transparent px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700/80 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </a>
            </div>

            {/* External Profile Links */}
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300"
              >
                <Linkedin className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
                LinkedIn Profile
              </a>

              {hasGithub ? (
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub Profile
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 rounded-md border border-dashed border-slate-300 bg-slate-100/70 px-3 py-1.5 text-xs font-medium text-slate-500 dark:border-slate-700/80 dark:bg-slate-900/50 dark:text-slate-400"
                  title="GitHub profile URL can be added in src/data/portfolioData.js"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub (Link Pending)
                </span>
              )}

              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {profileData.location}
              </span>
            </div>
          </div>

          {/* Right Column: IT Command Center / Readiness Summary Panel */}
          <aside
            aria-label="Candidate technical overview"
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0b1220]">
              {/* Panel Header Bar */}
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-500" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-200">
                    Technician Profile
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  SYS // READY
                </span>
              </div>

              <div className="space-y-4 p-5">
                {/* Verified Core Facts */}
                <dl className="space-y-3 text-sm">
                  <div className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50/80 p-3 dark:border-slate-800/80 dark:bg-slate-900/60">
                    <Briefcase
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[11px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Target Roles
                      </dt>
                      <dd className="mt-0.5 font-medium text-slate-800 dark:text-slate-200">
                        IT Support, Desktop Support, Helpdesk, IT Associate
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50/80 p-3 dark:border-slate-800/80 dark:bg-slate-900/60">
                    <GraduationCap
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[11px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Education
                      </dt>
                      <dd className="mt-0.5 font-medium text-slate-800 dark:text-slate-200">
                        BS Information Technology (2026) — PSU Bayambang
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* Three Core Pillars */}
                <div className="pt-1">
                  <p className="mb-2.5 font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Core Focus Areas
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 rounded-lg border border-slate-200/80 px-3 py-2.5 dark:border-slate-800">
                      <Cpu className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                          Hardware, OS &amp; User Support
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Workstations, printers, software setup &amp; diagnostics
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-lg border border-slate-200/80 px-3 py-2.5 dark:border-slate-800">
                      <Network className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                          Networking &amp; Systems Basics
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          LAN/Wi-Fi troubleshooting, cabling, VirtualBox &amp; AD basics
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-lg border border-slate-200/80 px-3 py-2.5 dark:border-slate-800">
                      <Code2 className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                          Web &amp; Database Systems
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          HTML, CSS, JavaScript, PHP, MySQL &amp; XAMPP
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
