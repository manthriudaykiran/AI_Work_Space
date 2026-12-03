import { ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppHref } from '../config/brand';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onBookCall: () => void;
}

const GROUNDING_COMMITMENTS = [
  {
    label: 'Language',
    value: 'Clear Telugu & Simple English',
  },
  {
    label: 'Background Needed',
    value: 'Zero Coding Required',
  },
  {
    label: 'Coaching Format',
    value: '1-on-1 On Your Real Work',
  },
  {
    label: 'Pathway',
    value: 'Learn · Build · Earn',
  },
];

export function HeroSection({ onBookCall }: HeroSectionProps) {
  const whatsappQuickHref = buildWhatsAppHref(
    'Hi Uday, I visited AI Work First and would like to know more about practical AI coaching.'
  );

  return (
    <section id="top" className="pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Main 2-column balanced editorial split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left column: Focal proposition */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-4">
            <div>
              {/* Quiet unboxed metadata line */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#595550]">
                <span className="text-[#C5621B]">Practical AI Coaching</span>
                <span aria-hidden="true">·</span>
                <span>Telugu &amp; English</span>
                <span aria-hidden="true">·</span>
                <span>No Coding Required</span>
              </div>

              <h1
                className="mt-5 font-display font-medium tracking-tight text-[#2E2E2E] text-balance"
                style={{
                  fontSize: 'clamp(2.35rem, 4.4vw, 3.75rem)',
                  lineHeight: 1.08,
                }}
              >
                {BRAND.headline}
              </h1>

              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#595550] sm:text-lg">
                Hands-on 1-on-1 coaching and personalised no-code automation setup for
                Telugu-speaking non-technical professionals, beginners, and curious learners.
                We sit together, pick one real task from your workday, and get it working
                calmly without jargon.
              </p>

              {/* Single dominant primary CTA + calm text alternative */}
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onBookCall}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#C5621B] px-6 py-3 text-base font-medium text-[#FFFDF9] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#AE5414] cursor-pointer"
                >
                  <span>Book a Call</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={whatsappQuickHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#2E2E2E] border-b border-[#2E2E2E]/30 pb-0.5 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#C5621B] hover:text-[#C5621B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#465E42]" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Quiet upfront pricing & coach note */}
            <div className="mt-10 border-t border-[#E4DCD1] pt-5 text-sm text-[#595550]">
              <p className="tabular-nums">
                Transparent pricing:{' '}
                <strong className="font-semibold text-[#2E2E2E]">
                  {BRAND.pricing.setup} setup
                </strong>{' '}
                +{' '}
                <strong className="font-semibold text-[#2E2E2E]">
                  {BRAND.pricing.monthly}/month
                </strong>{' '}
                ongoing support. Founded by{' '}
                <a
                  href="#about"
                  className="font-medium text-[#2E2E2E] underline decoration-[#E07A2F]/60 underline-offset-4 hover:text-[#C5621B]"
                >
                  {BRAND.founder}
                </a>
                .
              </p>
            </div>
          </div>

          {/* Right column: Full-height editorial coaching photograph */}
          <div className="lg:col-span-6">
            <EditorialImage
              src={BRAND.images.heroCoaching}
              alt="Practical 1-on-1 AI coaching session at a warm wooden desk with laptop and notebook"
              fallbackTitle="1-on-1 Practical AI Coaching"
              loading="eager"
              containerClassName="aspect-[4/3] lg:aspect-auto lg:h-full w-full rounded-2xl border border-[#E4DCD1]"
            />
          </div>
        </div>

        {/* Full-width grounding commitment strip below hero split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-y border-[#E4DCD1] py-7 lg:mt-16 lg:grid-cols-4 lg:gap-8">
          {GROUNDING_COMMITMENTS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs font-medium text-[#595550]">{item.label}</p>
              <p className="text-sm font-semibold text-[#2E2E2E] sm:text-[15px]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
