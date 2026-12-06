import { useState } from 'react';

const TONE_STYLES = [
  {
    bg: 'bg-[#141312]',
    title: 'text-[#EDE6DA]',
    author: 'text-[#A9A196]',
    accent: 'bg-[#C86442]',
  },
  {
    bg: 'bg-[#C86442]',
    title: 'text-[#F7F2E8]',
    author: 'text-[#F2EBE0]/80',
    accent: 'bg-[#141312]',
  },
  {
    bg: 'bg-[#E2D9C9]',
    title: 'text-[#11100F]',
    author: 'text-[#5E5448]',
    accent: 'bg-[#B85D3B]',
  },
];

export default function BookCover({ book, index = 0 }) {
  const [imgError, setImgError] = useState(false);
  const style = TONE_STYLES[index % TONE_STYLES.length];
  const displayTitle = book.title || book.id;
  const isPaused = book.status?.toLowerCase() === 'paused';
  const hasCover = Boolean(book.cover || book.image) && !imgError;
  const coverSrc = book.cover || book.image;

  const CardWrapper = book.link ? 'a' : 'div';
  const wrapperProps = book.link
    ? { href: book.link, target: '_blank', rel: 'noreferrer' }
    : {};

  return (
    <CardWrapper
      {...wrapperProps}
      className="group block snap-start shrink-0 w-[72%] sm:w-[46%] md:w-[calc((100%-40px)/3)]"
    >
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#E2D9C9]/80 bg-[#F7F2E8] shadow-sm group-hover:-translate-y-1 group-hover:shadow-md transition-all duration-300">
        {hasCover ? (
          <img
            src={coverSrc}
            alt={displayTitle}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className={`w-full h-full ${style.bg} p-5 flex flex-col justify-between`}>
            <span className={`w-6 h-0.5 ${style.accent}`} />
            <div>
              <h4 className={`font-display text-2xl leading-tight mb-1.5 ${style.title}`}>
                {displayTitle}
              </h4>
              {book.author && (
                <p className={`font-editorial text-lg tracking-wide ${style.author}`}>
                  {book.author}
                </p>
              )}
            </div>
          </div>
        )}

        {isPaused && (
          <span className="absolute top-3 right-3 font-mono-tech text-[11px] tracking-[0.16em] uppercase px-2.5 py-0.5 rounded-full bg-[#141312]/80 text-[#EDE6DA] backdrop-blur-sm border border-white/10">
            Paused
          </span>
        )}
      </div>
    </CardWrapper>
  );
}
