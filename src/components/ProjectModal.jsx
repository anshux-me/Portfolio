import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import ProjectLogo from './ProjectLogo';
import ProjectLinks from './ProjectLinks';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isLive = Boolean(project.links?.live?.trim());
  const overviewText =
    project.overview || project.description || project.summary;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#151916]/65 backdrop-blur-sm animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] rounded-3xl bg-[#EFF1EB] text-[#151916] border border-[#D1D6C9] shadow-[0_30px_80px_rgba(21,25,22,0.35)] overflow-hidden flex flex-col"
      >
        {/* 1) Top Visual Banner */}
        <div className="relative h-44 sm:h-48 bg-[#181D1A] shrink-0 flex items-center justify-center border-b border-white/10">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <ProjectLogo id={project.logo || project.id} className="w-16 h-16" />
          )}

          {/* Top-Left Metadata Pills */}
          <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
            <span className="font-display text-xs uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-white/10 text-[#E6EAE2] backdrop-blur-sm">
              {project.year} · {project.category}
            </span>
            {isLive && (
              <span className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-[#C86442]/20 text-[#F4A286] backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C86442] animate-pulse" />
                Live
              </span>
            )}
          </div>

          {/* Top-Right Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-[#EFF1EB] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 2) Scrollable Editorial Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div>
            <h2
              id="project-modal-title"
              className="font-display text-3xl sm:text-4xl text-[#151916] mb-3"
            >
              {project.title}
            </h2>
            <p className="font-editorial text-xl sm:text-[22px] leading-snug tracking-wide text-[#2C332E]">
              {overviewText}
            </p>
          </div>

          {project.highlights?.length > 0 && (
            <div className="rounded-2xl bg-[#E6E9E1]/80 border border-[#D1D6C9] p-5">
              <p className="font-display text-xs uppercase tracking-[0.18em] text-[#5E665D] mb-3">
                Key Highlights
              </p>
              <ul className="space-y-2.5">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 font-editorial text-lg leading-snug tracking-wide text-[#2C332E]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C86442] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {project.architecture && (
              <div>
                <p className="font-display text-xs uppercase tracking-[0.18em] text-[#5E665D] mb-2">
                  Architecture
                </p>
                <p className="font-editorial text-lg leading-snug tracking-wide text-[#2C332E]">
                  {project.architecture}
                </p>
              </div>
            )}

            {project.tags?.length > 0 && (
              <div>
                <p className="font-display text-xs uppercase tracking-[0.18em] text-[#5E665D] mb-2">
                  Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-editorial text-base tracking-wide px-3 py-1 rounded-full bg-[#181D1A] text-[#EFF1EB]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3) Sticky Bottom Action Bar */}
        <div className="px-6 sm:px-8 py-4 border-t border-[#D1D6C9] bg-[#E6E9E1]/60 shrink-0 flex flex-wrap items-center justify-between gap-3">
          <ProjectLinks links={project.links} variant="modal" />
          <button
            type="button"
            onClick={onClose}
            className="font-display text-xs uppercase tracking-[0.14em] px-4 py-2 rounded-full border border-[#D1D6C9] hover:border-[#151916]/50 text-[#5E665D] hover:text-[#151916] transition-colors cursor-pointer ml-auto"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
