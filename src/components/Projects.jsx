import React, { useState } from 'react';
import {
  FolderGit2,
  ExternalLink,
  Github,
  Eye,
  Monitor,
  ShieldCheck,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import ProjectModal from './ProjectModal';
import { projectsData } from '../data/portfolioData';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalInitialTab, setModalInitialTab] = useState('overview');

  const publishedProjects = projectsData.filter((p) => p.published !== false);

  const openModal = (project, tab = 'overview') => {
    setModalInitialTab(tab);
    setSelectedProject(project);
  };

  return (
    <section
      id="projects"
      className="border-b border-slate-200 bg-slate-100/50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#090e1a]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="04 // Featured Projects"
          title="Web & Systems Development Showcase"
          subtitle="Selected university and system builds demonstrating UI structure, database workflows, and practical problem solving. Links, screenshots, and live previews are configurable per project."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {publishedProjects.map((project) => {
            const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim());
            const hasGithubUrl = Boolean(project.githubUrl && project.githubUrl.trim());

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-[#0b1220] dark:hover:border-slate-700"
              >
                {/* Preview Image Header */}
                <button
                  type="button"
                  onClick={() => openModal(project, 'overview')}
                  className="relative block aspect-16/9 w-full overflow-hidden border-b border-slate-200 bg-slate-950 text-left focus:outline-none dark:border-slate-800"
                  aria-label={`Inspect preview and details for ${project.title}`}
                >
                  <img
                    src={project.previewImage}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-slate-900/85 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200 backdrop-blur-xs">
                    <Eye className="h-3 w-3 text-cyan-400" aria-hidden="true" />
                    Inspect Gallery
                  </span>
                </button>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
                      <FolderGit2 className="h-3 w-3" aria-hidden="true" />
                      {project.role}
                    </span>
                    {project.context && (
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {project.context}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.shortDescription}
                  </p>

                  {project.confidentialityNote && (
                    <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-800 dark:text-amber-200">
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{project.confidentialityNote}</span>
                    </div>
                  )}

                  {/* Technology Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => openModal(project, 'overview')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-cyan-600 dark:hover:bg-cyan-500"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      Project Details
                    </button>

                    {hasLiveUrl && (
                      <>
                        <button
                          type="button"
                          onClick={() => openModal(project, 'preview')}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300"
                        >
                          <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                          Live Demo
                        </button>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:text-white"
                          title="Open Live Project in new tab"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </>
                    )}

                    {hasGithubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub Repository
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          initialTab={modalInitialTab}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
