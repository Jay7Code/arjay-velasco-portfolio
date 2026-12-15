import React from 'react';

export default function SectionHeader({ tag, title, subtitle }) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="mb-2.5 inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium tracking-wider text-cyan-700 uppercase shadow-xs dark:border-slate-800 dark:bg-slate-900/80 dark:text-cyan-400">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" aria-hidden="true" />
        {tag}
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
