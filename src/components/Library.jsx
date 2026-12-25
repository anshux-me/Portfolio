import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import booksData from '../data/books.json';
import BookCover from './BookCover';
import EyeFollowButton from './EyeFollowButton';

export default function Library() {
  const [recommendation, setRecommendation] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const timerRef = useRef(null);
  const shelfRef = useRef(null);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0 });

  const books = booksData.books || [];
  const totalRead = booksData.totalRead ?? books.length;
  const currentlyReading =
    books.find((b) => b.status?.toLowerCase() === 'reading') || books[0];
  const readingProgress =
    typeof currentlyReading?.progress === 'number'
      ? Math.min(100, Math.max(0, currentlyReading.progress))
      : 45;

  const updateScrollEdges = useCallback(() => {
    const el = shelfRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(maxScroll <= 0 || el.scrollLeft >= maxScroll - 4);
  }, []);

  useEffect(() => {
    updateScrollEdges();
    window.addEventListener('resize', updateScrollEdges);
    return () => {
      window.removeEventListener('resize', updateScrollEdges);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [updateScrollEdges]);

  const handleMouseDown = (e) => {
    const el = shelfRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
  };

  const handleMouseMove = (e) => {
    if (!dragState.current.isDown) return;
    const el = shelfRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.4;
    el.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => {
    dragState.current.isDown = false;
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
    <section id="library" className="scroll-mt-24 pb-[100px]">
      <div className="mb-8">
        <p className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#485048] mb-2">
          03 / READING
        </p>
        <h2 className="font-display text-4xl sm:text-5xl text-[#151916] tracking-tight">
          Library
        </h2>
      </div>

      {/* Top Bento Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        {/* Currently Reading Card */}
        <div className="md:col-span-2 rounded-3xl bg-[#EFF1EB] border border-[#D1D6C9] p-6 sm:p-7 flex flex-col justify-between">
          <div className="flex items-center gap-2.5 mb-5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C86442] animate-pulse" />
            <span className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#485048]">
              CURRENTLY READING
            </span>
          </div>

          {currentlyReading && (
            <div className="flex items-center gap-5">
              {(currentlyReading.cover || currentlyReading.image) && (
                <img
                  src={currentlyReading.cover || currentlyReading.image}
                  alt={currentlyReading.title || currentlyReading.id}
                  loading="lazy"
                  className="w-16 sm:w-20 h-auto rounded-lg shadow-sm shrink-0"
                />
              )}
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-2xl sm:text-3xl text-[#151916] mb-1 leading-snug">
                  {currentlyReading.title || currentlyReading.id}
                </h3>
                <p className="font-editorial text-lg tracking-wide text-[#485048]">
                  {currentlyReading.author || 'Richard Carlson'}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Reading Log Card */}
        <div className="md:col-span-1 rounded-3xl bg-[#181D1A] border border-white/10 p-6 sm:p-7 flex flex-col justify-between">
          <span className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#A9A196]">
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
      <div className="mb-10">
        {/* Header Row */}
        <div className="flex items-baseline justify-between mb-4">
          <p className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#485048]">
            BOOK SHELF
          </p>
          <p
            className={`font-mono-tech text-xs tracking-[0.2em] uppercase text-[#485048] transition-opacity duration-300 ${
              atEnd && atStart ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {atEnd ? '← SCROLL BACK' : 'SCROLL TO VIEW MORE →'}
          </p>
        </div>

        {/* Shelf Container with Right-Edge Fade */}
        <div className="relative">
          <div
            ref={shelfRef}
            onScroll={updateScrollEdges}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={stopDragging}
            onMouseLeave={stopDragging}
            className="flex gap-[20px] overflow-x-auto snap-x snap-mandatory no-scrollbar cursor-grab active:cursor-grabbing pb-2"
          >
            {books.map((book, idx) => (
              <BookCover key={book.id} book={book} index={idx} />
            ))}
          </div>

          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#E6E9E1] to-transparent transition-opacity duration-300 ${
              atEnd ? 'opacity-0' : 'opacity-100'
            }`}
          />
        </div>
      </div>

      {/* Recommendation Section */}
      <form onSubmit={handleSubmit} className="relative">
        <label
          htmlFor="book-recommendation"
          className="block font-mono-tech text-xs tracking-[0.18em] uppercase text-[#485048] mb-2.5 ml-1"
        >
          Got a book for me?
        </label>
        <div className="flex items-center gap-2 rounded-full bg-[#EFF1EB] border border-[#D1D6C9] p-1.5 pl-4 sm:pl-6 focus-within:border-[#485048] transition-colors">
          <input
            id="book-recommendation"
            type="text"
            value={recommendation}
            onChange={(e) => setRecommendation(e.target.value)}
            placeholder="Suggest a book or article I should read next"
            className="flex-1 min-w-0 bg-transparent py-2.5 font-editorial text-[14px] sm:text-xl tracking-wide text-[#151916] placeholder:text-[#485048]/80 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-5 sm:py-2.5 shrink-0 rounded-full bg-[#181D1A] hover:bg-[#C86442] text-[#EFF1EB] font-mono-tech text-[11px] sm:text-xs tracking-wider uppercase whitespace-nowrap transition-colors duration-200 cursor-pointer"
          >
            {submitted ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <span>Suggest</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>

        {submitted && (
          <p className="mt-2.5 ml-4 font-editorial text-lg tracking-wide text-[#C86442]">
            Thanks, added to my list.
          </p>
        )}
      </form>

      {/* Misty Atlas Entry Button */}
      <div className="mt-14 sm:mt-16 flex flex-col items-center justify-center gap-3 text-center">
        <p className="font-handwriting text-2xl text-[#485048]">
          Beyond the bookshelf — places I&apos;ve wandered &amp; dream of
        </p>
        <EyeFollowButton
          label="Explore Places"
          to="/travel"
          ariaLabel="Open Misty Atlas travel page"
        />
      </div>
    </section>
  );
}
