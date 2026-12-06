import { useEffect } from 'react';
import { X } from 'lucide-react';
import ProjectLogo from './ProjectLogo';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const githubUrl = project.links?.github || project.github;
  const liveUrl = project.links?.live;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#11100F]/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-[#F7F2E8] border border-[#E2D9C9] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dark Header Banner */}
        <div className="relative bg-[#141312] px-6 sm:px-8 py-10 flex items-center justify-center border-b border-white/10">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="max-h-40 rounded-xl object-cover"
            />
          ) : (
            <ProjectLogo id={project.logo || project.id} className="w-20 h-20" />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-[#C86442] text-[#EDE6DA] flex items-center justify-center transition-colors duration-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          <p className="font-editorial text-lg tracking-wider text-[#8E7F70] mb-1">
            {project.year} · {project.category}
          </p>
          <h3
            id="project-modal-title"
            className="font-display text-3xl sm:text-4xl text-[#11100F] mb-4"
          >
            {project.title}
          </h3>
          <p className="font-editorial text-xl sm:text-[22px] leading-snug tracking-wide text-[#3A3530] mb-6">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-editorial text-base tracking-wide px-3 py-0.5 rounded-full bg-[#141312] text-[#EDE6DA]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="font-editorial text-lg tracking-wide px-5 py-2 rounded-full border border-[#E2D9C9] bg-[#F2EBE0] text-[#3A3530] hover:border-[#8E7F70] transition-colors cursor-pointer"
            >
              Close
            </button>
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className="font-editorial text-lg tracking-wide px-5 py-2 rounded-full border border-[#141312] text-[#141312] hover:bg-[#141312] hover:text-[#EDE6DA] transition-colors"
              >
                Live Demo ↗
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-editorial text-lg tracking-wide px-5 py-2 rounded-full bg-[#141312] text-[#EDE6DA] hover:bg-[#C86442] transition-colors"
              >
                View on GitHub ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
