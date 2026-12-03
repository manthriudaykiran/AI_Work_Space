import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppHref } from '../config/brand';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  onBookCall: () => void;
}

interface FormState {
  name: string;
  contact: string;
  language: 'Telugu' | 'Telugu & English' | 'English';
  task: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  task?: string;
}

export function ContactSection({ onBookCall }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    contact: '',
    language: 'Telugu & English',
    task: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.name.trim();
    const trimmedContact = form.contact.trim();
    const trimmedTask = form.task.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = trimmedContact.replace(/[^\d]/g, '');
    if (!emailRegex.test(trimmedContact) && phoneDigits.length < 10) {
      nextErrors.contact = 'Enter a valid email address or a 10-digit WhatsApp/phone number.';
    }

    if (trimmedTask.length < 8) {
      nextErrors.task = 'Share a short sentence about the work task you want help with.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const composedMessage = `Hi Uday,\nName: ${form.name.trim()}\nContact: ${form.contact.trim()}\nPreferred Language: ${form.language}\nTask I want help with: ${form.task.trim()}`;
  const whatsappSendHref = buildWhatsAppHref(composedMessage);
  const emailSendHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `AI Work First Inquiry — ${form.name.trim()}`
  )}&body=${encodeURIComponent(composedMessage)}`;

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 5 columns: Direct contact options */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-medium text-[#C5621B]">Get in Touch</p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#2E2E2E] text-balance sm:text-4xl">
              Ready to get your first AI task done together?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#595550]">
              Book a free 20-minute call or send a direct message on WhatsApp or email. Tell me
              a little about your work and we will look at practical next steps calmly.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onBookCall}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#C5621B] px-6 py-3 text-base font-medium text-[#FFFDF9] whitespace-nowrap transition-colors duration-150 hover:bg-[#AE5414] cursor-pointer"
              >
                <span>Book a Call</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 space-y-5 border-t border-[#E4DCD1] pt-8">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-xl border border-[#E4DCD1] bg-[#FFFDF9] p-4 transition-colors duration-150 hover:border-[#A8BFA3]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EBF0E8] text-[#465E42]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#595550]">WhatsApp Direct</p>
                  <p className="mt-0.5 text-base font-semibold text-[#2E2E2E] tabular-nums group-hover:text-[#465E42]">
                    +91 80741 41026
                  </p>
                  <p className="mt-0.5 text-xs text-[#595550]">
                    Fastest way for a quick question in Telugu or English
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${BRAND.email}`}
                className="group flex items-start gap-4 rounded-xl border border-[#E4DCD1] bg-[#FFFDF9] p-4 transition-colors duration-150 hover:border-[#E07A2F]/60"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFE8DE] text-[#C5621B]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#595550]">Email</p>
                  <p className="mt-0.5 truncate text-base font-semibold text-[#2E2E2E] group-hover:text-[#C5621B]">
                    {BRAND.email}
                  </p>
                  <p className="mt-0.5 text-xs text-[#595550]">
                    Share details about your role or workflow anytime
                  </p>
                </div>
              </a>
            </div>
          </Reveal>

          {/* Right 7 columns: Validated inquiry form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E4DCD1] bg-[#FFFDF9] p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-5 py-4">
                  <div className="flex items-center gap-2.5 text-[#465E42]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <p className="text-sm font-semibold">Note Prepared for {BRAND.founder}</p>
                  </div>

                  <h3 className="font-display text-2xl font-medium text-[#2E2E2E]">
                    Thank you, {form.name.trim()}. Choose how you would like to send your note.
                  </h3>
                  <p className="text-sm leading-relaxed text-[#595550]">
                    To keep your inquiry direct with zero middlemen, click below to open your
                    pre-filled message on WhatsApp or in your email app.
                  </p>

                  <div className="rounded-xl border border-[#E4DCD1] bg-[#F9F5F0] p-4 text-sm text-[#2E2E2E] whitespace-pre-line">
                    {composedMessage}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={whatsappSendHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2E2E2E] px-5 py-2.5 text-sm font-medium text-[#F9F5F0] whitespace-nowrap transition-colors duration-150 hover:bg-[#1C1B1A]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <a
                      href={emailSendHref}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E4DCD1] bg-[#FFFDF9] px-5 py-2.5 text-sm font-medium text-[#2E2E2E] whitespace-nowrap transition-colors duration-150 hover:bg-[#F9F5F0]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="min-h-[44px] px-3 text-sm font-medium text-[#595550] hover:text-[#2E2E2E] cursor-pointer"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-[#2E2E2E]">
                      Tell me about your first AI task
                    </h3>
                    <p className="mt-1 text-sm text-[#595550]">
                      Share one real task you want to make easier. No technical terms needed.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#2E2E2E]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="e.g., Srinivas Rao"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#E4DCD1] bg-[#F9F5F0]/60 px-3.5 py-2.5 text-sm text-[#2E2E2E] placeholder:text-[#595550]/60 focus:border-[#C5621B] focus:bg-[#FFFDF9] focus:outline-none"
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-[#AE5414]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-info"
                        className="block text-sm font-medium text-[#2E2E2E]"
                      >
                        WhatsApp Number or Email
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        value={form.contact}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, contact: e.target.value }));
                          if (errors.contact)
                            setErrors((prev) => ({ ...prev, contact: undefined }));
                        }}
                        placeholder="e.g., 98765 43210 or name@email.com"
                        aria-invalid={Boolean(errors.contact)}
                        aria-describedby={errors.contact ? 'contact-info-error' : undefined}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#E4DCD1] bg-[#F9F5F0]/60 px-3.5 py-2.5 text-sm text-[#2E2E2E] placeholder:text-[#595550]/60 focus:border-[#C5621B] focus:bg-[#FFFDF9] focus:outline-none"
                      />
                      {errors.contact && (
                        <p id="contact-info-error" className="mt-1.5 text-xs text-[#AE5414]">
                          {errors.contact}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-[#2E2E2E]">
                      Preferred Coaching Language
                    </span>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {(['Telugu', 'Telugu & English', 'English'] as const).map((option) => {
                        const active = form.language === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, language: option }))}
                            className={`min-h-[44px] rounded-lg border px-2.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer ${
                              active
                                ? 'border-[#C5621B] bg-[#F9F5F0] text-[#2E2E2E]'
                                : 'border-[#E4DCD1] bg-[#FFFDF9] text-[#595550] hover:border-[#2E2E2E]/30 hover:text-[#2E2E2E]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-task"
                      className="block text-sm font-medium text-[#2E2E2E]"
                    >
                      What work task would you like to simplify first?
                    </label>
                    <textarea
                      id="contact-task"
                      rows={4}
                      value={form.task}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, task: e.target.value }));
                        if (errors.task) setErrors((prev) => ({ ...prev, task: undefined }));
                      }}
                      placeholder="Example: I spend hours writing weekly reports and client emails in English, and want a simpler repeatable way to handle them."
                      aria-invalid={Boolean(errors.task)}
                      aria-describedby={errors.task ? 'contact-task-error' : undefined}
                      className="mt-1.5 block w-full rounded-lg border border-[#E4DCD1] bg-[#F9F5F0]/60 px-3.5 py-2.5 text-sm leading-relaxed text-[#2E2E2E] placeholder:text-[#595550]/60 focus:border-[#C5621B] focus:bg-[#FFFDF9] focus:outline-none"
                    />
                    {errors.task && (
                      <p id="contact-task-error" className="mt-1.5 text-xs text-[#AE5414]">
                        {errors.task}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#2E2E2E] px-5 py-3 text-sm font-medium text-[#F9F5F0] whitespace-nowrap transition-colors duration-150 hover:bg-[#1C1B1A] sm:w-auto cursor-pointer"
                    >
                      <span>Prepare Message for Uday</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
