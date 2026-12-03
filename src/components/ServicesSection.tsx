import { ArrowRight, Check } from 'lucide-react';
import { BRAND } from '../config/brand';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onBookCall: () => void;
}

const SETUP_INCLUDES = [
  '1-on-1 discovery to map 2–3 recurring tasks from your actual workday',
  'Hands-on guided sessions in clear Telugu and simple English',
  'Your first AI workflows built and completed live with you',
  'Personalised prompt library tailored to your tone, role, and format',
  'Clean no-code automation setup using everyday tools—zero programming',
  'Simple step-by-step reference notes so you can run everything independently',
];

const MONTHLY_INCLUDES = [
  'Scheduled 1-on-1 coaching check-ins to build confidence steadily',
  'Refining prompts and automations as your real work tasks change',
  'Troubleshooting when a workflow feels stuck or unclear',
  'Adding new practical use cases as AI tools evolve—without chasing hype',
  'Pause or cancel before any new month with a simple message',
];

export function ServicesSection({ onBookCall }: ServicesSectionProps) {
  return (
    <section id="services" className="border-y border-[#E4DCD1] bg-[#FFFDF9] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-[#C5621B]">Services &amp; transparent pricing</p>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#2E2E2E] text-balance sm:text-4xl">
            Practical coaching and personalised setup—built around your real work.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#595550]">
            No pre-recorded video library where you are left alone to figure things out.
            We work together directly on your real tasks, then keep supporting you as you grow.
          </p>
        </Reveal>

        {/* Asymmetric 12-column editorial layout */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left 7 columns: Service pillars + calm desk editorial photography */}
          <div className="space-y-8 lg:col-span-7">
            <Reveal className="border-t border-[#E4DCD1] pt-6">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-lg font-medium text-[#E07A2F] tabular-nums">
                  01.
                </span>
                <h3 className="font-display text-2xl font-medium text-[#2E2E2E]">
                  Practical 1-on-1 AI Coaching
                </h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[#595550]">
                Live, unhurried coaching sessions designed for non-technical professionals,
                business owners, and curious learners. We explain every step in comfortable
                Telugu and simple English so you build real skill—not just copy-paste habits.
              </p>
            </Reveal>

            <Reveal delay={0.05} className="border-t border-[#E4DCD1] pt-6">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-lg font-medium text-[#E07A2F] tabular-nums">
                  02.
                </span>
                <h3 className="font-display text-2xl font-medium text-[#2E2E2E]">
                  Personalised No-Code Automation Setup
                </h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[#595550]">
                Every job has repetitive friction—weekly updates, email drafts, meeting
                notes, spreadsheet cleanup, or research summaries. Together, we configure
                reusable workspaces, templates, and light no-code automations tailored to
                your daily routine.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="border-t border-[#E4DCD1] pt-6">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-lg font-medium text-[#E07A2F] tabular-nums">
                  03.
                </span>
                <h3 className="font-display text-2xl font-medium text-[#2E2E2E]">
                  Ongoing Monthly Companion Support
                </h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[#595550]">
                AI tools keep changing, and new tasks come up at work. Ongoing monthly support
                gives you a calm coach to turn to—helping you keep workflows sharp, add new
                use cases, and stay confident over time.
              </p>
            </Reveal>

            <Reveal delay={0.14} className="pt-2">
              <EditorialImage
                src={BRAND.images.calmDesk}
                alt="Organized minimalist workspace desk with laptop, cream notebook, terracotta pen, and sage mug in morning sunlight"
                fallbackTitle="Calm, Organised AI Workspace"
                containerClassName="aspect-[16/9] w-full rounded-2xl border border-[#E4DCD1]"
              />
            </Reveal>
          </div>

          {/* Right 5 columns: Single clean pricing specification sheet */}
          <Reveal
            delay={0.08}
            className="rounded-2xl border border-[#E4DCD1] bg-[#F9F5F0] p-6 sm:p-8 lg:col-span-5 lg:sticky lg:top-24"
          >
            <p className="text-sm font-medium text-[#465E42]">Straightforward Investment</p>
            <h3 className="mt-2 font-display text-2xl font-medium text-[#2E2E2E]">
              Setup + Ongoing Coaching
            </h3>

            {/* Two-part clear pricing breakdown */}
            <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#E4DCD1] py-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-[#595550]">One-Time Setup</p>
                <p className="mt-1 font-display text-3xl font-medium tracking-tight text-[#2E2E2E] tabular-nums">
                  {BRAND.pricing.setup}
                </p>
                <p className="mt-1 text-xs text-[#595550]">
                  First tasks + personalised workspace
                </p>
              </div>
              <div className="sm:border-l sm:border-[#E4DCD1] sm:pl-4 lg:border-l-0 lg:pl-0 xl:border-l xl:pl-4">
                <p className="text-xs font-medium text-[#595550]">Monthly Coaching</p>
                <p className="mt-1 font-display text-3xl font-medium tracking-tight text-[#2E2E2E] tabular-nums">
                  {BRAND.pricing.monthly}
                  <span className="font-sans text-sm font-normal text-[#595550]">/month</span>
                </p>
                <p className="mt-1 text-xs text-[#595550]">
                  Ongoing guidance &amp; updates
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#2E2E2E]">
                  Included in the {BRAND.pricing.setup} setup
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[#595550]">
                  {SETUP_INCLUDES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C5621B]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#E4DCD1] pt-5">
                <p className="text-sm font-semibold text-[#2E2E2E]">
                  Included in {BRAND.pricing.monthly}/month support
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[#595550]">
                  {MONTHLY_INCLUDES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#465E42]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onBookCall}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#C5621B] px-5 py-3 text-base font-medium text-[#FFFDF9] whitespace-nowrap transition-colors duration-150 hover:bg-[#AE5414] cursor-pointer"
              >
                <span>Book a Call</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="mt-3 text-center text-xs leading-relaxed text-[#595550]">
                Start with a free 20-minute introductory call. No pressure to sign up until
                we both agree it fits your work.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
