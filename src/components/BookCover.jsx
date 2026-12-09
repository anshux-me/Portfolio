import { useState } from 'react';

const STATUS_META = {
  reading: { label: 'READING', dotClass: 'bg-[#C86442]' },
  paused: { label: 'PAUSED', dotClass: 'bg-[#6B726B]' },
  read: { label: 'FINISHED', dotClass: 'bg-[#181D1A]' },
  finished: { label: 'FINISHED', dotClass: 'bg-[#181D1A]' },
};

const FALLBACK_TONES = [
  'bg-[#181D1A] text-[#EFF1EB]',
  'bg-[#C86442] text-[#EFF1EB]',
  'bg-[#D1D6C9] text-[#151916]',
];

export default function BookCover({ book, index = 0 }) {
  const [imgError, setImgError] = useState(false);

  const displayTitle = book.title || book.id;
  const displayAuthor = book.author || 'Unknown Author';
  const rawStatus = (book.status || 'read').toLowerCase();
  const statusInfo = STATUS_META[rawStatus] || STATUS_META.read;
  const hasCover = Boolean(book.cover || book.image) && !imgError;
  const coverSrc = book.cover || book.image;

  const CardWrapper = book.link ? 'a' : 'div';
  const wrapperProps = book.link
    ? {
        href: book.link,
        target: '_blank',
        rel: 'noreferrer',
        draggable: false,
      }
    : {};

  return (
    <CardWrapper
      {...wrapperProps}
      className="group block snap-start shrink-0 w-[140px] sm:w-[160px] select-none"
    >
      {/* Fixed 240px Cover Slot, bottom-aligned, original aspect ratio */}
      <div className="h-[240px] w-full flex items-end mb-3">
        {hasCover ? (
          <img
            src={coverSrc}
            alt={displayTitle}
            loading="lazy"
            draggable={false}
            onError={() => setImgError(true)}
            style={{
              width: 'auto',
              height: 'auto',
              maxWidth: '160px',
              maxHeight: '240px',
              borderRadius: '8px',
            }}
            className="shadow-[0_6px_16px_rgba(21,25,22,0.12)] group-hover:-translate-y-[3px] group-hover:shadow-[0_10px_24px_rgba(21,25,22,0.18)] transition-all duration-300"
          />
        ) : (
          <div
            style={{ borderRadius: '8px' }}
            className={`w-full h-[210px] p-4 flex flex-col justify-between shadow-[0_6px_16px_rgba(21,25,22,0.12)] group-hover:-translate-y-[3px] group-hover:shadow-[0_10px_24px_rgba(21,25,22,0.18)] transition-all duration-300 ${
              FALLBACK_TONES[index % FALLBACK_TONES.length]
            }`}
          >
            <span className="w-5 h-0.5 bg-current opacity-60" />
            <p className="font-mono-tech text-[13px] leading-snug line-clamp-3">
              {displayTitle}
            </p>
          </div>
        )}
      </div>

      {/* Metadata Under Cover: 1. Title, 2. Status */}
      <div className="space-y-1">
        <h4 className="font-mono-tech text-[13px] leading-snug text-[#151916] line-clamp-2 group-hover:text-[#C86442] transition-colors">
          {displayTitle}
        </h4>
        <div className="flex items-center gap-1.5 pt-0.5">
          <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dotClass}`} />
          <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#485048]">
            {statusInfo.label}
          </span>
        </div>
      </div>
    </CardWrapper>
  );
}
