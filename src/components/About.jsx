import { QUICK_LINKS, SKILLS } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="rounded-3xl bg-[#141312] border border-white/10 px-6 sm:px-10 py-10 sm:py-12 shadow-[0_20px_50px_rgba(17,16,15,0.12)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#8E7F70] mb-2">
              01 / PROFILE
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#EDE6DA] tracking-tight">
              About
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                className="font-mono-tech text-sm tracking-wide text-[#A9A196] hover:text-[#C86442] transition-colors duration-300"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>

        <p className="font-editorial text-[22px] sm:text-[25px] leading-snug tracking-wide text-[#EDE6DA]/95 max-w-3xl mb-10">
          I&apos;m Anshu Kumar, a software developer and machine learning engineer
          focused on building fast, thoughtful tools—from real-time speech and
          vision pipelines to clean, distraction-free web interfaces.
        </p>

        <div>
          <p className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#8E7F70] mb-4">
            TECHNICAL TOOLKIT
          </p>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {SKILLS.map((group) => (
              <div
                key={group.category}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <span className="font-mono-tech text-xs tracking-[0.18em] uppercase text-[#A9A196] shrink-0">
                  {group.category}
                </span>
                <div className="flex flex-wrap sm:justify-end gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="font-editorial text-lg tracking-wide px-3 py-0.5 rounded-full bg-[#1E1C1A] border border-white/10 text-[#EDE6DA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
