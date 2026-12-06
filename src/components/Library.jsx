import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import booksData from '../data/books.json';
import BookCover from './BookCover';

export default function Library() {
  const [recommendation, setRecommendation] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const timerRef = useRef(null);
  const shelfRef = useRef(null);

  const books = booksData.books || [];
  const totalRead = booksData.totalRead ?? books.length;
  const currentlyReading =
    books.find((b) => b.status?.toLowerCase() === 'reading') || books[0];

  const updateScrollState = useCallback(() => {
    const el = shelfRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(0);
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }
    const current = el.scrollLeft;
    setScrollProgress(Math.min(1, Math.max(0, current / maxScroll)));
    setCanScrollPrev(current > 4);
    setCanScrollNext(current < maxScroll - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => {
      window.removeEventListener('resize', updateScrollState);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [updateScrollState]);

  const scrollShelfBy = (direction) => {
    const el = shelfRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.85;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleTrackClick = (e) => {
    const el = shelfRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: ratio * maxScroll, behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!recommendation.trim()) return;

    setRecommendation('');
    setSubmitted(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setSubmitted(false);
    }, 3200);
  };

  return (
    <section id="library" className="scroll-mt-24">
      <div className="mb-8">
        <p className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#8E7F70] mb-2">
          03 / READING
        </p>
        <h2 className="font-display text-4xl sm:text-5xl text-[#11100F] tracking-tight">
          Library
        </h2>
      </div>

      {/* Top Bento Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        {/* Currently Reading */}
        <div className="md:col-span-2 rounded-3xl bg-[#F7F2E8] border border-[#E2D9C9] p-6 sm:p-7 flex flex-col justify-between">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C86442] animate-pulse" />
            <span className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#8E7F70]">
              CURRENTLY READING
            </span>
          </div>

          {currentlyReading && (
            <div>
              <h3 className="font-display text-3xl text-[#11100F] mb-1">
                {currentlyReading.title || currentlyReading.id}
              </h3>
              {currentlyReading.author && (
                <p className="font-editorial text-lg tracking-wider text-[#8E7F70] mb-3">
                  {currentlyReading.author}
                </p>
              )}
              <p className="font-editorial text-xl leading-snug tracking-wide text-[#3A3530]">
                {currentlyReading.note ||
                  'A quiet reminder to slow down, let minor friction pass, and focus energy on what actually compounds.'}
              </p>
            </div>
          )}
        </div>

        {/* Reading Log */}
        <div className="md:col-span-1 rounded-3xl bg-[#141312] border border-white/10 p-6 sm:p-7 flex flex-col justify-between">
          <span className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#8E7F70]">
            READING LOG
          </span>

          <div className="my-4">
            <p className="font-display text-6xl sm:text-7xl text-[#EDE6DA] leading-none">
              {totalRead}
            </p>
          </div>

          <p className="font-editorial text-lg tracking-wide text-[#A9A196]">
            Books logged &amp; annotated
          </p>
        </div>
      </div>

      {/* Horizontally Scrollable Book Shelf */}
      <div className="mb-8">
        <p className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#8E7F70] mb-4">
          BOOK SHELF
        </p>

        <div
          ref={shelfRef}
          onScroll={updateScrollState}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
        >
          {books.map((book, idx) => (
            <BookCover key={book.id} book={book} index={idx} />
          ))}
        </div>

        {/* Progress Bar & PREV / NEXT Controls */}
        <div className="mt-5 flex items-center gap-6">
          <div
            role="slider"
            tabIndex={0}
            aria-label="Book shelf scroll progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(scrollProgress * 100)}
            onClick={handleTrackClick}
            className="relative flex-1 h-[1.5px] bg-[#141312]/15 cursor-pointer py-2 -my-2 bg-clip-content"
          >
            <div className="w-full h-[1.5px] bg-[#141312]/15 relative">
              <div
                className="absolute top-0 left-0 h-[1.5px] bg-[#B85D3B] transition-all duration-150"
                style={{ width: `${Math.max(8, scrollProgress * 100)}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => scrollShelfBy(-1)}
              disabled={!canScrollPrev}
              className={`font-mono-tech text-xs tracking-[0.22em] uppercase transition-colors ${
                canScrollPrev
                  ? 'text-[#11100F] hover:text-[#B85D3B] cursor-pointer'
                  : 'text-[#8E7F70]/40 cursor-default'
              }`}
            >
              ← PREV
            </button>
            <button
              type="button"
              onClick={() => scrollShelfBy(1)}
              disabled={!canScrollNext}
              className={`font-mono-tech text-xs tracking-[0.22em] uppercase transition-colors ${
                canScrollNext
                  ? 'text-[#11100F] hover:text-[#B85D3B] cursor-pointer'
                  : 'text-[#8E7F70]/40 cursor-default'
              }`}
            >
              NEXT →
            </button>
          </div>
        </div>
      </div>

      {/* Recommendation Box */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex items-center rounded-full bg-[#F7F2E8] border border-[#E2D9C9] p-1.5 pl-5 focus-within:border-[#8E7F70] transition-colors">
          <input
            type="text"
            value={recommendation}
            onChange={(e) => setRecommendation(e.target.value)}
            placeholder="recommend me a book or article"
            aria-label="Recommend a book or article"
            className="w-full bg-transparent font-editorial text-xl tracking-wide text-[#11100F] placeholder:text-[#8E7F70] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Submit recommendation"
            className="w-10 h-10 shrink-0 rounded-full bg-[#141312] hover:bg-[#C86442] text-[#EDE6DA] flex items-center justify-center transition-colors duration-200 cursor-pointer"
          >
            {submitted ? (
              <Check className="w-4 h-4" />
            ) : (
              <ArrowRight className="w-4 h-4" />
            )}
          </button>
        </div>

        {submitted && (
          <p className="mt-2.5 ml-4 font-editorial text-lg tracking-wide text-[#B85D3B]">
            Noted — thank you.
          </p>
        )}
      </form>
    </section>
  );
}
