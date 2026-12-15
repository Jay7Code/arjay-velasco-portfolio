import React from 'react';
import {
  User,
  CheckCircle2,
  MapPin,
  GraduationCap,
  Calendar,
  BookOpen,
  Building2,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { aboutData } from '../data/portfolioData';

const DETAIL_ICONS = {
  Degree: GraduationCap,
  Institution: Building2,
  Major: BookOpen,
  Graduate: Calendar,
  Location: MapPin,
};

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-slate-200 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="01 // About Me"
          title="Practical, People-Focused IT Foundation"
          subtitle="Combining hands-on IT support internship exposure with web and database development fundamentals."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Narrative & Academic Snapshot */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b1220]">
              <div className="mb-4 flex items-center gap-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <User className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                Professional Introduction
              </div>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {aboutData.summary}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                {aboutData.approach}
              </p>
            </div>

            {/* Key Facts Grid */}
            <div className="grid gap-3 sm:grid-cols-2">
              {aboutData.details.map((item) => {
                const Icon = DETAIL_ICONS[item.label] || GraduationCap;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0b1220]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-cyan-700 dark:border-slate-800 dark:bg-slate-900 dark:text-cyan-400">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Personal Qualities */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b1220]">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Personal Qualities &amp; Work Ethic
              </h3>
              <ul className="mt-5 space-y-4">
                {aboutData.qualities.map((quality) => (
                  <li key={quality.title} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {quality.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {quality.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
