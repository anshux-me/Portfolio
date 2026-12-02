const TONE_STYLES = {
  obsidian: {
    bg: 'bg-[#141312]',
    title: 'text-[#EDE6DA]',
    author: 'text-[#A9A196]',
    accent: 'bg-[#C86442]',
  },
  terracotta: {
    bg: 'bg-[#C86442]',
    title: 'text-[#F7F2E8]',
    author: 'text-[#F2EBE0]/80',
    accent: 'bg-[#141312]',
  },
  stone: {
    bg: 'bg-[#E2D9C9]',
    title: 'text-[#11100F]',
    author: 'text-[#5E5448]',
    accent: 'bg-[#B85D3B]',
  },
};

export default function BookCover({ book }) {
  const style = TONE_STYLES[book.tone] || TONE_STYLES.obsidian;

  return (
    <div className="group">
      <div
        className={`relative aspect-[3/4] rounded-2xl ${style.bg} p-5 flex flex-col justify-between border border-[#E2D9C9]/60 shadow-sm group-hover:-translate-y-1 group-hover:shadow-md transition-all duration-300`}
      >
        <div className="flex items-center justify-between">
          <span className={`w-6 h-0.5 ${style.accent}`} />
          <span className={`font-mono-tech text-[11px] tracking-widest ${style.author}`}>
            {book.year}
          </span>
        </div>

        <div>
          <h4 className={`font-display text-2xl leading-tight mb-1.5 ${style.title}`}>
            {book.title}
          </h4>
          <p className={`font-editorial text-lg tracking-wide ${style.author}`}>
            {book.author}
          </p>
        </div>
      </div>
    </div>
  );
}
