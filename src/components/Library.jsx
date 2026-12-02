import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  CURRENTLY_READING,
  LATEST_READS,
  READING_LOG_COUNT,
} from '../data/portfolio';
import BookCover from './BookCover';

export default function Library() {
  const [recommendation, setRecommendation] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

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

          <div>
            <h3 className="font-display text-3xl text-[#11100F] mb-1">
              {CURRENTLY_READING.title}
            </h3>
            <p className="font-editorial text-lg tracking-wider text-[#8E7F70] mb-3">
              {CURRENTLY_READING.author}
            </p>
            <p className="font-editorial text-xl leading-snug tracking-wide text-[#3A3530]">
              {CURRENTLY_READING.note}
            </p>
          </div>
        </div>

        {/* Reading Log */}
        <div className="md:col-span-1 rounded-3xl bg-[#141312] border border-white/10 p-6 sm:p-7 flex flex-col justify-between">
          <span className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#8E7F70]">
            READING LOG
          </span>

          <div className="my-4">
            <p className="font-display text-6xl sm:text-7xl text-[#EDE6DA] leading-none">
              {READING_LOG_COUNT}
            </p>
          </div>

          <p className="font-editorial text-lg tracking-wide text-[#A9A196]">
            Books logged &amp; annotated
          </p>
        </div>
      </div>

      {/* Latest Three Reads */}
      <div className="mb-8">
        <p className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#8E7F70] mb-4">
          LATEST THREE READS
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {LATEST_READS.map((book) => (
            <BookCover key={book.id} book={book} />
          ))}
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
