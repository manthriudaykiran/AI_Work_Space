import { useState, useEffect, type FormEvent } from 'react';
import { Mail, MessageCircle, X } from 'lucide-react';
import { BRAND, buildWhatsAppHref } from '../config/brand';

interface BookCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TIME_SLOTS = [
  'Morning (9 AM – 12 PM IST)',
  'Afternoon (2 PM – 5 PM IST)',
  'Evening (6 PM – 8:30 PM IST)',
] as const;

export function BookCallModal({ isOpen, onClose }: BookCallModalProps) {
  const [name, setName] = useState('');
  const [timeSlot, setTimeSlot] = useState<(typeof TIME_SLOTS)[number]>(TIME_SLOTS[2]);
  const [language, setLanguage] = useState<'Telugu' | 'Telugu & English' | 'English'>(
    'Telugu & English'
  );
  const [goal, setGoal] = useState('');
  const [error, setError] = useState('');
  const [readyToSend, setReadyToSend] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name so Uday knows who is reaching out.');
      return;
    }
    setError('');
    setReadyToSend(true);
  };

  const bookingSummary = [
    `Hi Uday, I would like to book a 20-minute introductory call with AI Work First.`,
    `Name: ${name.trim() || 'Interested Learner'}`,
    `Preferred Time: ${timeSlot}`,
    `Language: ${language}`,
    goal.trim() ? `First task / goal: ${goal.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = buildWhatsAppHref(bookingSummary);
  const emailHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `Book a Call — ${name.trim() || 'AI Work First'}`
  )}&body=${encodeURIComponent(bookingSummary)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-call-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2E2E]/55 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E4DCD1] bg-[#FFFDF9] p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#C5621B]">
              20-Minute Introductory Conversation · Free
            </p>
            <h2
              id="book-call-modal-title"
              className="mt-1 font-display text-2xl font-medium text-[#2E2E2E]"
            >
              Book a Call with {BRAND.founder}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E4DCD1] text-[#595550] transition-colors duration-150 hover:bg-[#F9F5F0] hover:text-[#2E2E2E] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#595550]">
          Tell me your preferred time and language. We will talk calmly about one real task
          from your workday and see if coaching ({BRAND.pricing.setup} setup +{' '}
          {BRAND.pricing.monthly}/month) is the right fit.
        </p>

        {readyToSend ? (
          <div className="mt-6 space-y-5 border-t border-[#E4DCD1] pt-6">
            <div className="rounded-xl border border-[#A8BFA3]/60 bg-[#EBF0E8]/60 p-4 text-sm text-[#2E2E2E] whitespace-pre-line">
              {bookingSummary}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#C5621B] px-4 py-2.5 text-sm font-medium text-[#FFFDF9] whitespace-nowrap transition-colors duration-150 hover:bg-[#AE5414]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Confirm on WhatsApp</span>
              </a>

              <a
                href={emailHref}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#E4DCD1] bg-[#FFFDF9] px-4 py-2.5 text-sm font-medium text-[#2E2E2E] whitespace-nowrap transition-colors duration-150 hover:bg-[#F9F5F0]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send via Email</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => setReadyToSend(false)}
              className="text-xs font-medium text-[#595550] underline underline-offset-4 hover:text-[#2E2E2E] cursor-pointer"
            >
              Change time or details
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4 border-t border-[#E4DCD1] pt-5">
            <div>
              <label htmlFor="modal-name" className="block text-sm font-medium text-[#2E2E2E]">
                Your Name
              </label>
              <input
                id="modal-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your name"
                className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#E4DCD1] bg-[#F9F5F0]/60 px-3.5 py-2 text-sm text-[#2E2E2E] placeholder:text-[#595550]/60 focus:border-[#C5621B] focus:bg-[#FFFDF9] focus:outline-none"
              />
              {error && <p className="mt-1.5 text-xs text-[#AE5414]">{error}</p>}
            </div>

            <div>
              <span className="block text-sm font-medium text-[#2E2E2E]">
                Preferred Time Window (IST)
              </span>
              <div className="mt-2 space-y-2">
                {TIME_SLOTS.map((slot) => {
                  const active = timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`flex min-h-[44px] w-full items-center justify-between rounded-lg border px-3.5 py-2 text-left text-sm transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'border-[#C5621B] bg-[#F9F5F0] font-medium text-[#2E2E2E]'
                          : 'border-[#E4DCD1] bg-[#FFFDF9] text-[#595550] hover:text-[#2E2E2E]'
                      }`}
                    >
                      <span>{slot}</span>
                      <span className="text-xs text-[#C5621B]">
                        {active ? 'Selected' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-[#2E2E2E]">
                Preferred Language
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(['Telugu', 'Telugu & English', 'English'] as const).map((lang) => {
                  const active = language === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLanguage(lang)}
                      className={`min-h-[42px] rounded-lg border px-2 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'border-[#C5621B] bg-[#F9F5F0] text-[#2E2E2E]'
                          : 'border-[#E4DCD1] bg-[#FFFDF9] text-[#595550] hover:text-[#2E2E2E]'
                      }`}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="modal-goal" className="block text-sm font-medium text-[#2E2E2E]">
                One task you would like AI help with (optional)
              </label>
              <input
                id="modal-goal"
                type="text"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g., Client emails, Excel reports, meeting summaries"
                className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#E4DCD1] bg-[#F9F5F0]/60 px-3.5 py-2 text-sm text-[#2E2E2E] placeholder:text-[#595550]/60 focus:border-[#C5621B] focus:bg-[#FFFDF9] focus:outline-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#C5621B] px-5 py-3 text-sm font-medium text-[#FFFDF9] transition-colors duration-150 hover:bg-[#AE5414] cursor-pointer"
              >
                Continue to Confirm Call
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
