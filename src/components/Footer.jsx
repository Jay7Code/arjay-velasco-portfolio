import React from 'react';
import { Terminal, ArrowUp } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800/80 dark:bg-[#060911]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400">
          <Terminal className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-slate-900 dark:text-slate-200">
              {profileData.name}
            </strong>{' '}
            · IT Support &amp; Technology Portfolio
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span>{profileData.location}</span>
          <span aria-hidden="true">•</span>
          <a
            href={`mailto:${profileData.email}`}
            className="transition-colors hover:text-cyan-600 dark:hover:text-cyan-400"
          >
            {profileData.email}
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-slate-600 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-300 dark:hover:border-cyan-500/40 dark:hover:text-cyan-400"
          >
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
