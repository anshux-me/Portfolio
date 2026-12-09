import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react';

const INTENT_OPTIONS = [
  {
    id: 'founder',
    label: 'A founder',
    sublabel: 'Building a product or early-stage team',
    opening: "I'm working on an early-stage product and would love to chat.",
  },
  {
    id: 'hiring',
    label: 'Hiring for a role',
    sublabel: 'ML, full-stack, or engineering opportunity',
    opening: "We're hiring for an engineering role and your background stood out.",
  },
  {
    id: 'collaborate',
    label: 'Building something together',
    sublabel: 'Side project, research, or open source',
    opening: "I'd love to explore collaborating on a project or research idea.",
  },
  {
    id: 'hi',
    label: 'Just saying hi',
    sublabel: 'A quick note, question, or book recommendation',
    opening: 'Wanted to drop a quick note and say hello.',
  },
];

export function buildDraftNote({ intent, name, contextLine }) {
  const cleanName = (name || '').trim() || 'there';
  const cleanContext = (contextLine || '').trim();
  const intentObj = INTENT_OPTIONS.find((item) => item.id === intent);
  const opening = intentObj
    ? intentObj.opening
    : 'Wanted to reach out and connect.';

  const lines = [
    'Hi Anshu,',
    '',
    `I'm ${cleanName}. ${opening}`,
  ];

  if (cleanContext) {
    lines.push('', cleanContext);
  }

  lines.push(
    '',
    'Would love to connect when you have a moment.',
    '',
    cleanName
  );

  return lines.join('\n');
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [step, setStep] = useState(1);
  const [skipped, setSkipped] = useState(false);
  const [selectedIntent, setSelectedIntent] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contextLine, setContextLine] = useState('');
  const [skipReplyTo, setSkipReplyTo] = useState('');
  const [note, setNote] = useState('');
  const [validationError, setValidationError] = useState('');
  const [sendStatus, setSendStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'
  const [sendError, setSendError] = useState('');
  const [copied, setCopied] = useState(false);

  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const intentLabel =
    INTENT_OPTIONS.find((item) => item.id === selectedIntent)?.label || '';

  const handleSelectIntent = (intentId) => {
    setSelectedIntent(intentId);
    setSkipped(false);
    setValidationError('');
    setStep(2);
  };

  const handleSkip = () => {
    setSkipped(true);
    setSelectedIntent(null);
    setNote('');
    setValidationError('');
    setSendError('');
    setStep(3);
  };

  const handleToStep3 = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setValidationError('Please share your name so I know who is writing.');
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    setValidationError('');
    setNote(
      buildDraftNote({
        intent: selectedIntent,
        name,
        contextLine,
      })
    );
    setStep(3);
  };

  const handleBackFromStep3 = () => {
    setSendError('');
    if (skipped) {
      setStep(1);
    } else {
      setStep(2);
    }
  };

  const handleSendNote = async (e) => {
    e.preventDefault();
    if (!note.trim()) {
      setSendError('Your note is empty — write a few words before sending.');
      return;
    }

    if (skipped && skipReplyTo.trim() && !EMAIL_REGEX.test(skipReplyTo.trim())) {
      setSendError('Please enter a valid email address or leave it blank.');
      return;
    }

    const serviceId =
      import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_lf1wyti';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setSendStatus('error');
      setSendError(
        'Email service is not configured yet. Please write to me directly below.'
      );
      return;
    }

    setSendStatus('sending');
    setSendError('');

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          to_name: 'Anshu Kumar',
          from_name: name.trim() || 'Portfolio Visitor',
          reply_to: (skipped ? skipReplyTo : email).trim() || 'Not provided',
          intent: intentLabel || 'Direct note (skipped)',
          context_line: contextLine.trim() || '—',
          message: note.trim(),
        },
        { publicKey }
      );

      setSendStatus('sent');
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error('EmailJS send error:', err);
      }
      setSendStatus('error');
      setSendError(
        'Could not send right now. Feel free to retry or email me directly below.'
      );
    }
  };

  const handleReset = () => {
    setStep(1);
    setSkipped(false);
    setSelectedIntent(null);
    setName('');
    setEmail('');
    setContextLine('');
    setSkipReplyTo('');
    setNote('');
    setValidationError('');
    setSendStatus('idle');
    setSendError('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('anshukr384@gmail.com');
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API unavailable
    }
  };

  const isSent = sendStatus === 'sent';

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center scroll-mt-0 pt-16 pb-28"
    >
      <div className="w-full max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="mb-8">
          <p className="font-display text-xs uppercase tracking-[0.24em] text-[#5E665D] mb-2">
            04 / CONTACT
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#151916] tracking-tight mb-3">
            Leave a note
          </h2>
          <p className="font-serif-editorial text-[15px] sm:text-base text-[#5E665D] max-w-lg leading-relaxed">
            No forms to wrestle with — pick a starting point, add where I can
            reach you, and edit the letter however you like.
          </p>
        </div>

        {/* Contained Stationery Card */}
        <div className="rounded-[26px] bg-[#EFF1EB] border border-[#D1D6C9] shadow-[0_14px_38px_rgba(21,25,22,0.05)] overflow-hidden">
          {/* Card Header Metadata Strip */}
          <div className="px-6 sm:px-8 py-4 border-b border-[#D1D6C9]/80 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className={`w-2 h-2 rounded-full transition-colors ${isSent ? 'bg-[#283D32]' : 'bg-[#C86442]'
                  }`}
              />
              <span className="font-display text-xs uppercase tracking-[0.2em] text-[#5E665D]">
                {isSent ? 'DISPATCHED' : 'STATIONERY · ITSANSHU.ME'}
              </span>
            </div>

            {!isSent && (
              <div className="flex items-center gap-3">
                {step === 1 && (
                  <button
                    type="button"
                    onClick={handleSkip}
                    className="font-display text-xs uppercase tracking-[0.2em] text-[#5E665D] hover:text-[#C86442] transition-colors cursor-pointer"
                  >
                    SKIP
                  </button>
                )}
                <span className="font-display text-xs tracking-[0.14em] text-[#5E665D] bg-[#E6E9E1] border border-[#D1D6C9] rounded-full px-2.5 py-0.5">
                  ({step}/3)
                </span>
              </div>
            )}
          </div>

          {/* Card Body */}
          <div className="p-6 sm:p-8">
            {isSent ? (
              <div
                key="sent"
                className="animate-step-in py-8 text-center flex flex-col items-center"
              >
                <div className="w-12 h-12 rounded-full bg-[#181D1A] text-[#EFF1EB] flex items-center justify-center mb-4">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#151916] mb-2">
                  Note delivered.
                </h3>
                <p className="font-serif-editorial text-base text-[#5E665D] max-w-md mb-6">
                  {name.trim()
                    ? `Thank you, ${name.trim()} — I'll read your note and reply soon.`
                    : "Thank you — I'll read your note and reply soon."}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="font-display text-xs uppercase tracking-[0.16em] px-5 py-2.5 rounded-full border border-[#D1D6C9] hover:border-[#181D1A] text-[#151916] transition-colors cursor-pointer"
                >
                  Write another note
                </button>
              </div>
            ) : step === 1 ? (
              <div key="step-1" className="animate-step-in">
                <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#151916] mb-6">
                  Who&apos;s writing?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {INTENT_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelectIntent(option.id)}
                      className="group text-left p-4 sm:p-5 rounded-2xl bg-[#E6E9E1]/55 hover:bg-[#E6E9E1] border border-[#D1D6C9] hover:border-[#181D1A]/40 transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div>
                        <p className="font-serif-editorial text-lg text-[#151916] mb-0.5">
                          {option.label}
                        </p>
                        <p className="font-editorial text-base tracking-wide text-[#5E665D]">
                          {option.sublabel}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#5E665D] group-hover:text-[#C86442] group-hover:translate-x-1 transition-all shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            ) : step === 2 ? (
              <form
                key="step-2"
                onSubmit={handleToStep3}
                className="animate-step-in"
                noValidate
              >
                <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#151916] mb-1.5">
                  Who should I reply to?
                </h3>
                {intentLabel && (
                  <p className="font-display text-xs uppercase tracking-[0.2em] text-[#C86442] mb-6">
                    WRITING AS · {intentLabel.toUpperCase()}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-display text-xs uppercase tracking-[0.18em] text-[#5E665D] mb-2"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ada Lovelace"
                      className="w-full bg-transparent border-b border-[#C6CCB9] focus:border-[#181D1A] py-2 font-serif-editorial text-base text-[#151916] placeholder:text-[#5E665D]/60 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-display text-xs uppercase tracking-[0.18em] text-[#5E665D] mb-2"
                    >
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ada@analytical.org"
                      className="w-full bg-transparent border-b border-[#C6CCB9] focus:border-[#181D1A] py-2 font-serif-editorial text-base text-[#151916] placeholder:text-[#5E665D]/60 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="contact-context"
                    className="block font-display text-xs uppercase tracking-[0.18em] text-[#5E665D] mb-2"
                  >
                    Anything else? One line (optional)
                  </label>
                  <input
                    id="contact-context"
                    type="text"
                    value={contextLine}
                    onChange={(e) => setContextLine(e.target.value)}
                    placeholder="Saw your work on Fluento..."
                    className="w-full bg-transparent border-b border-[#C6CCB9] focus:border-[#181D1A] py-2 font-serif-editorial text-base text-[#151916] placeholder:text-[#5E665D]/60 focus:outline-none transition-colors"
                  />
                </div>

                {validationError && (
                  <p className="font-display text-xs tracking-wide text-[#C86442] mb-4">
                    {validationError}
                  </p>
                )}

                <div className="pt-5 mt-4 border-t border-[#D1D6C9]/70 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setValidationError('');
                      setStep(1);
                    }}
                    className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.16em] text-[#5E665D] hover:text-[#151916] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-4 ml-auto">
                    <span className="font-serif-editorial italic text-sm text-[#5E665D]">
                      Doesn&apos;t send yet, don&apos;t worry
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.16em] px-5 py-2.5 rounded-full bg-[#181D1A] hover:bg-[#C86442] text-[#EFF1EB] transition-colors cursor-pointer"
                    >
                      <span>Write my note</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <form
                key="step-3"
                onSubmit={handleSendNote}
                className="animate-step-in"
              >
                <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#151916] mb-5">
                  Your note, edit it if you like
                </h3>

                {skipped && (
                  <div className="mb-5">
                    <input
                      type="text"
                      value={skipReplyTo}
                      onChange={(e) => setSkipReplyTo(e.target.value)}
                      placeholder="Where should I reply? (optional)"
                      aria-label="Where should I reply? (optional)"
                      className="w-full bg-transparent border-b border-[#C6CCB9] focus:border-[#181D1A] py-2 font-serif-editorial text-base text-[#151916] placeholder:text-[#5E665D]/60 focus:outline-none transition-colors"
                    />
                  </div>
                )}

                <div className="rounded-2xl bg-[#E6E9E1]/55 border border-[#D1D6C9] focus-within:border-[#181D1A]/50 p-4 sm:p-5 transition-colors">
                  <textarea
                    rows={7}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Hi Anshu, ..."
                    aria-label="Your note"
                    className="w-full bg-transparent font-serif-editorial text-base leading-relaxed text-[#151916] placeholder:text-[#5E665D]/60 focus:outline-none resize-y"
                  />
                </div>

                {sendError && (
                  <p className="font-display text-xs tracking-wide text-[#C86442] mt-3">
                    {sendError}
                  </p>
                )}

                <div className="pt-5 mt-5 border-t border-[#D1D6C9]/70 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleBackFromStep3}
                    disabled={sendStatus === 'sending'}
                    className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.16em] text-[#5E665D] hover:text-[#151916] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    disabled={sendStatus === 'sending'}
                    className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.16em] px-6 py-2.5 rounded-full bg-[#181D1A] hover:bg-[#C86442] text-[#EFF1EB] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {sendStatus === 'sending' ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Send</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Direct Email Fallback */}
        <div className="mt-5 px-2 flex flex-wrap items-center justify-between gap-3">
          <p className="font-serif-editorial text-sm text-[#5E665D]">
            or write to me directly:{' '}
            <a
              href="mailto:hello@itsanshu.me"
              className="text-[#151916] border-b border-[#C6CCB9] hover:border-[#C86442] hover:text-[#C86442] transition-colors pb-0.5"
            >
              anshukr384@gmail.com
            </a>
          </p>

          <button
            type="button"
            onClick={handleCopyEmail}
            className={`font-display text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer ${copied ? 'text-[#C86442]' : 'text-[#5E665D] hover:text-[#151916]'
              }`}
          >
            {copied ? 'Copied' : 'Copy email'}
          </button>
        </div>
      </div>
    </section>
  );
}
