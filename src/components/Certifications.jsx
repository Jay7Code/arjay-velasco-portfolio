import React, { useState, useEffect } from 'react';
import { Award, Download, ExternalLink, Image as ImageIcon, X } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { certificationsData } from '../data/portfolioData';

export default function Certifications() {
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    if (!previewCert) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewCert]);

  return (
    <section
      id="certifications"
      className="border-b border-slate-200 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="05 // Certifications & Training"
          title="Verified Training & Technical Credentials"
          subtitle="Completed training programs supporting operating system administration, troubleshooting, and structured ICT project coordination."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {certificationsData.map((cert) => {
            const hasPdf = Boolean(cert.certificatePdf && cert.certificatePdf.trim());
            const hasPreview = Boolean(cert.previewImage && cert.previewImage.trim());
            const hasLink = Boolean(cert.credentialUrl && cert.credentialUrl.trim());

            return (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-[#0b1220] dark:hover:border-slate-700"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-cyan-700 dark:border-slate-800 dark:bg-slate-900 dark:text-cyan-400">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                      Training Certificate
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-blue-700 dark:text-cyan-400">
                    {cert.issuer}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {cert.focus}
                  </p>
                </div>

                {(hasPdf || hasPreview || hasLink) && (
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                    {hasPdf && (
                      <a
                        href={cert.certificatePdf}
                        download
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-cyan-600 dark:hover:bg-cyan-500"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Download Certificate (PDF)
                      </a>
                    )}

                    {hasPreview && (
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300"
                      >
                        <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        Preview Certificate
                      </button>
                    )}

                    {hasLink && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-cyan-600 dark:hover:bg-cyan-500"
                      >
                        Verify Credential
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Optional Certificate Image Modal */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewCert.title} certificate preview`}
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0b1220]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {previewCert.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {previewCert.issuer}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                aria-label="Close certificate preview"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4">
              <img
                src={previewCert.previewImage}
                alt={`${previewCert.title} certificate`}
                className="max-h-[75vh] w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
