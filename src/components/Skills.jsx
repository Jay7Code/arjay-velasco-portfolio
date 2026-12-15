import React, { useState } from 'react';
import { MonitorCog, Network, Server, Code2, Wrench, Layers } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { skillCategories } from '../data/portfolioData';

const CATEGORY_ICONS = {
  'it-support': MonitorCog,
  networking: Network,
  sysadmin: Server,
  'web-dev': Code2,
  tools: Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="border-b border-slate-200 bg-slate-100/50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#090e1a]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="02 // Technical Skills"
          title="Core IT Support & Technical Capabilities"
          subtitle="Organized across support, networking, systems administration, web development, and platforms—clearly distinguishing academic lab exposure from hands-on internship work."
        />

        {/* Interactive Filter Tabs */}
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter technical skills by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
              selectedCategory === 'all'
                ? 'border-blue-600 bg-blue-600 text-white dark:border-cyan-500 dark:bg-cyan-600'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700'
            }`}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            All Categories
          </button>

          {skillCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Wrench;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'border-blue-600 bg-blue-600 text-white dark:border-cyan-500 dark:bg-cyan-600'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Skill Cards Grid */}
        <div
          className={`grid gap-5 ${
            visibleCategories.length === 1
              ? 'grid-cols-1'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Wrench;
            return (
              <div
                key={category.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-[#0b1220] dark:hover:border-slate-700"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-cyan-700 dark:border-slate-800 dark:bg-slate-900 dark:text-cyan-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {category.name}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {category.shortDesc}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-2 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500"
                          aria-hidden="true"
                        />
                        {skill.name}
                      </span>
                      {skill.tag && (
                        <span className="shrink-0 rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-400">
                          {skill.tag}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
