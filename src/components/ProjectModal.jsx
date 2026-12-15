import React, { useState, useEffect } from 'react';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Monitor,
  Images,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  PlayCircle,
  ShieldCheck,
} from 'lucide-react';

function renderMediaItem(item) {
  if (!item) return null;

  if (item.type === 'video') {
    const isEmbedVideo =
      item.src.includes('youtube.com/embed') || item.src.includes('player.vimeo.com');
    if (isEmbedVideo) {
      return (
        <iframe
          src={item.src}
          title={item.title || 'Project video demonstration'}
          className="aspect-video w-full rounded-lg border border-slate-200 bg-slate-950 dark:border-slate-800"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      );
    }
    return (
      <video
        src={item.src}
        controls
        className="aspect-video w-full rounded-lg border border-slate-200 bg-slate-950 dark:border-slate-800"
      >
        Your browser does not support video playback.
      </video>
    );
  }

  return (
    <img
      src={item.src}
      alt={item.title || 'Project screenshot'}
      className="aspect-video w-full rounded-lg border border-slate-200 bg-slate-950 object-cover dark:border-slate-800"
    />
  );
}

export default function ProjectModal({ project, initialTab = 'overview', onClose }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [mediaIndex, setMediaIndex] = useState(0);
  const [iframeLoadError, setIframeLoadError] = useState(false);

  const hasLiveUrl = Boolean(project?.liveUrl && project.liveUrl.trim());
  const hasGithubUrl = Boolean(project?.githubUrl && project.githubUrl.trim());
  const mediaList =
    project?.gallery && project.gallery.length > 0
      ? project.gallery
      : project?.previewImage
        ? [{ type: 'image', src: project.previewImage, title: project.title, caption: '' }]
        : [];

  useEffect(() => {
    setActiveTab(initialTab === 'preview' && hasLiveUrl ? 'preview' : 'overview');
    setMediaIndex(0);
    setIframeLoadError(false);
  }, [project, initialTab, hasLiveUrl]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;

  const currentMedia = mediaList[mediaIndex] || mediaList[0];

  const prevMedia = () => {
    setMediaIndex((prev) => (prev - 1 + mediaList.length) % mediaList.length);
  };

  const nextMedia = () => {
    setMediaIndex((prev) => (prev + 1) % mediaList.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0b1220]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
                {project.role}
              </span>
              {project.context && (
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {project.context}
                </span>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="mt-1.5 text-xl font-bold text-slate-900 dark:text-white"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label="Close project details"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Optional View Switcher (Overview/Gallery vs Live Website Preview) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-6 py-2.5 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="flex items-center gap-2" role="tablist" aria-label="Project modal views">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              onClick={() => setActiveTab('overview')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'overview'
                  ? 'bg-blue-600 text-white dark:bg-cyan-600'
                  : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Images className="h-3.5 w-3.5" aria-hidden="true" />
              Overview &amp; Gallery
            </button>

            {hasLiveUrl && (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'preview'}
                onClick={() => setActiveTab('preview')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === 'preview'
                    ? 'bg-blue-600 text-white dark:bg-cyan-600'
                    : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                Live Website Preview
              </button>
            )}
          </div>

          {/* Direct Action Links */}
          <div className="flex items-center gap-2">
            {hasLiveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-cyan-600 dark:hover:bg-cyan-500"
              >
                Open Live Project
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            {hasGithubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub Repo
              </a>
            )}
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6">
          {activeTab === 'overview' ? (
            <div className="space-y-6">
              {/* Interactive Media Gallery */}
              {currentMedia && (
                <div className="space-y-3">
                  <div className="relative">
                    {renderMediaItem(currentMedia)}

                    {mediaList.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={prevMedia}
                          className="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 text-white transition-colors hover:bg-slate-900"
                          aria-label="Previous project media"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={nextMedia}
                          className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 text-white transition-colors hover:bg-slate-900"
                          aria-label="Next project media"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Caption & Thumbnails */}
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {currentMedia.title}
                      </p>
                      {currentMedia.caption && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {currentMedia.caption}
                        </p>
                      )}
                    </div>

                    {mediaList.length > 1 && (
                      <div className="flex items-center gap-2">
                        {mediaList.map((item, idx) => (
                          <button
                            key={`${item.title}-${idx}`}
                            type="button"
                            onClick={() => setMediaIndex(idx)}
                            className={`flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium transition-colors ${
                              idx === mediaIndex
                                ? 'border-cyan-500 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                                : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-400'
                            }`}
                          >
                            {item.type === 'video' && (
                              <PlayCircle className="h-3 w-3" aria-hidden="true" />
                            )}
                            {idx + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {project.confidentialityNote && (
                <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-200">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{project.confidentialityNote}</span>
                </div>
              )}

              {/* Description & Contributions */}
              <div className="grid gap-6 md:grid-cols-12">
                <div className="space-y-4 md:col-span-7">
                  <div>
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Project Overview
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.fullDescription || project.shortDescription}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Contributions &amp; Features
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {project.contributions.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Technologies Used
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Live Website Preview Tab */
            <div className="space-y-4">
              {project.embedAllowed !== false && !iframeLoadError ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                      <span>
                        Some external sites block embedded frames. If the preview appears blank,
                        open it directly.
                      </span>
                    </div>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:underline dark:text-cyan-400"
                    >
                      Open Live Project
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800">
                    <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-400/60" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-400/60" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-400/60" />
                      <span className="ml-2 truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {project.liveUrl}
                      </span>
                    </div>
                    <iframe
                      src={project.liveUrl}
                      title={`${project.title} live preview`}
                      className="h-[58vh] w-full bg-white"
                      loading="lazy"
                      onError={() => setIframeLoadError(true)}
                    />
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900/40">
                  <Monitor className="h-10 w-10 text-slate-400" aria-hidden="true" />
                  <h4 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    Embedded Preview Unavailable
                  </h4>
                  <p className="mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-400">
                    This hosted project does not permit inline iframe embedding. You can launch the
                    live website directly in a new browser tab.
                  </p>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-cyan-600 dark:hover:bg-cyan-500"
                  >
                    Open Live Project
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
