import { ArrowRight } from 'lucide-react';
import { BRAND, FRAMEWORK_STAGES } from '../config/brand';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface HowItWorksSectionProps {
  onBookCall: () => void;
}

export function HowItWorksSection({ onBookCall }: HowItWorksSectionProps) {
  return (
    <section id="how-it-works" className="border-y border-[#E4DCD1] bg-[#FFFDF9] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 5 columns: Framework intro + tactile editorial visual */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <Reveal>
              <p className="text-sm font-medium text-[#C5621B]">How It Works</p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#2E2E2E] text-balance sm:text-4xl">
                The Learn–Build–Earn framework.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#595550]">
                Progress with AI works best in calm, logical steps. Rather than overwhelming
                you with dozens of apps in week one, we follow three grounded stages at your
                pace.
              </p>

              <div className="mt-8">
                <EditorialImage
                  src={BRAND.images.frameworkVisual}
                  alt="Three stepping architectural forms in saffron terracotta, calm sage ceramic, and charcoal stone symbolizing Learn, Build, and Earn"
                  fallbackTitle="Learn · Build · Earn"
                  containerClassName="aspect-[4/3] w-full rounded-2xl border border-[#E4DCD1]"
                />
                <p className="mt-3 text-xs text-[#595550]">
                  Learn one real task · Build repeatable systems · Earn steadier capability at work
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right 7 columns: Sequential editorial stages */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E4DCD1] border-t border-[#E4DCD1]">
              {FRAMEWORK_STAGES.map((stage, idx) => (
                <Reveal key={stage.number} delay={idx * 0.06} className="py-8 first:pt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-2xl font-medium text-[#E07A2F] tabular-nums">
                        {stage.number}
                      </span>
                      <h3 className="font-display text-2xl font-medium text-[#2E2E2E] sm:text-3xl">
                        {stage.name}
                      </h3>
                    </div>
                    <p className="text-sm font-medium text-[#465E42]">{stage.subtitle}</p>
                  </div>

                  <p className="mt-4 text-[15px] leading-relaxed text-[#595550]">
                    {stage.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {stage.whatHappens.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#2E2E2E]"
                      >
                        <span
                          aria-hidden="true"
                          className="font-medium text-[#465E42] select-none"
                        >
                          —
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>

            <Reveal
              delay={0.12}
              className="mt-4 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#E4DCD1] bg-[#F9F5F0] p-6 sm:flex-row sm:items-center sm:p-7"
            >
              <div>
                <p className="font-display text-xl font-medium text-[#2E2E2E]">
                  Not sure which task to start with?
                </p>
                <p className="mt-1 text-sm text-[#595550]">
                  Bring your ordinary workday to a 20-minute call and we will pick the clearest first step together.
                </p>
              </div>
              <button
                type="button"
                onClick={onBookCall}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2E2E2E] px-5 py-2.5 text-sm font-medium text-[#F9F5F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1C1B1A] cursor-pointer"
              >
                <span>Book a Call</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
