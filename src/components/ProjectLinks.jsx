import { ArrowUpRight, Github, Globe } from 'lucide-react';

export default function ProjectLinks({ links, variant = 'card' }) {
  const liveUrl = links?.live?.trim();
  const githubUrl = links?.github?.trim();

  if (!liveUrl && !githubUrl) return null;

  if (variant === 'modal') {
    return (
      <div className="flex flex-wrap items-center gap-2.5">
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.14em] bg-[#C86442] hover:bg-[#b55535] text-[#EFF1EB] rounded-full px-4 py-2 transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Live</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.14em] bg-[#181D1A] hover:bg-[#2a332e] text-[#EFF1EB] rounded-full px-4 py-2 transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    );
  }

  return (
    <div
      className="flex flex-wrap items-center gap-2"
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
    >
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.14em] bg-[#181D1A] hover:bg-[#C86442] text-[#EFF1EB] rounded-full px-3 py-1 transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C86442] animate-pulse" />
          <span>Live</span>
          <ArrowUpRight className="w-3 h-3" />
        </a>
      )}
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.14em] bg-[#E6E9E1] hover:bg-[#181D1A] text-[#151916] hover:text-[#EFF1EB] border border-[#D1D6C9] rounded-full px-3 py-1 transition-colors"
        >
          <Github className="w-3 h-3" />
          <span>GitHub</span>
        </a>
      )}
    </div>
  );
}
