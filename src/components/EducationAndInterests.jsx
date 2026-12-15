import React from 'react';
import { GraduationCap, Compass, Cloud, Server, Network, Layers } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { educationData, careerInterestsData } from '../data/portfolioData';

const TOPIC_ICONS = {
  'Systems Administration': Server,
  'Cloud Engineering': Cloud,
  'Microsoft Azure': Layers,
  'IT Infrastructure': Server,
  'Network Administration': Network,
};

export default function EducationAndInterests() {
  return (
    <section
      id="education"
      className="border-b border-slate-200 bg-slate-100/50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#090e1a]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Education Column */}
          <div className="lg:col-span-5">
            <SectionHeader
              tag="06 // Education"
              title="Academic Background"
              subtitle="Formal degree foundation in Information Technology, web systems, and mobile development."
            />

            <div className="space-y-4">
              {educationData.map((edu) => (
                <article
                  key={edu.degree}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b1220]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-cyan-400">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {edu.institution}
                  </p>
                  <p className="mt-2 inline-flex rounded border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-medium text-cyan-700 dark:text-cyan-300">
                    {edu.major}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Career Interests Column */}
          <div className="lg:col-span-7">
            <SectionHeader
              tag="07 // Career Growth"
              title={careerInterestsData.title}
              subtitle={careerInterestsData.description}
            />

            <div className="grid gap-3.5 sm:grid-cols-2">
              {careerInterestsData.topics.map((topic) => {
                const Icon = TOPIC_ICONS[topic.name] || Compass;
                return (
                  <div
                    key={topic.name}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-[#0b1220] dark:hover:border-slate-700"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-cyan-700 dark:border-slate-800 dark:bg-slate-900 dark:text-cyan-400">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {topic.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {topic.note}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
