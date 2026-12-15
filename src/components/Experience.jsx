import React from 'react';
import { Briefcase, Building2, Calendar, CheckSquare, Server } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { experienceData } from '../data/portfolioData';

const EXPOSURE_TAGS = [
  'Laptops & Printers',
  'Wi-Fi & Access Points',
  'LAN & Ethernet Cabling',
  'Grandstream Systems',
  'Opera / Visionline',
  'Basic Server Monitoring',
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-slate-200 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="03 // Internship Experience"
          title="Hands-On MIS & IT Support Exposure"
          subtitle="Practical internship experience supporting hospitality departments, end-user devices, network connectivity, and operational systems."
        />

        <div className="space-y-6">
          {experienceData.map((exp) => (
            <article
              key={exp.id}
              className="rounded-xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#0b1220]"
            >
              {/* Top Meta Header */}
              <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-6 sm:flex-row sm:items-center dark:border-slate-800">
                <div>
                  <div className="mb-2 inline-flex items-center gap-2 rounded-md border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-blue-700 uppercase dark:border-cyan-500/25 dark:bg-cyan-500/10 dark:text-cyan-300">
                    <Briefcase className="h-3 w-3" aria-hidden="true" />
                    {exp.type}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {exp.position}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Building2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      {exp.company}
                    </span>
                    <span className="text-slate-400" aria-hidden="true">
                      •
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Server className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      {exp.department}
                    </span>
                  </div>
                </div>

                <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-xs font-medium text-slate-700 sm:self-center dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                  <Calendar className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                  {exp.duration}
                </div>
              </div>

              {/* Responsibilities & System Exposure */}
              <div className="p-6">
                <h4 className="mb-4 font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Key Responsibilities &amp; Exposure
                </h4>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50/70 p-3 text-sm leading-relaxed text-slate-700 dark:border-slate-800/70 dark:bg-slate-900/50 dark:text-slate-300"
                    >
                      <CheckSquare
                        className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5 dark:border-slate-800/80">
                  <span className="mr-1 font-mono text-[11px] font-medium text-slate-500 uppercase dark:text-slate-400">
                    Environment Exposure:
                  </span>
                  {EXPOSURE_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
