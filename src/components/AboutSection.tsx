import { BRAND } from '../config/brand';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

const COACHING_PRINCIPLES = [
  {
    title: 'Your mother tongue is an advantage',
    detail:
      'Understanding new technology is far easier when you can ask questions freely in Telugu without worrying about polished technical English.',
  },
  {
    title: 'One finished task beats ten watched videos',
    detail:
      'Every session ends with something usable for your actual work—never just slides or abstract prompt theory.',
  },
  {
    title: 'Honest pacing, zero hype',
    detail:
      'No exaggerated income claims, no pressure tactics. Just patient, steady guidance so AI becomes a quiet, dependable part of your routine.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Portrait column */}
          <Reveal className="lg:col-span-5">
            <EditorialImage
              src={BRAND.images.founderPortrait}
              alt="Portrait of Uday Kiran, founder of AI Work First and Practical AI Coach"
              fallbackTitle={`${BRAND.founder} · ${BRAND.role}`}
              containerClassName="aspect-[3/4] w-full max-w-[420px] mx-auto lg:max-w-none rounded-2xl border border-[#E4DCD1]"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-[#595550] max-w-[420px] mx-auto lg:max-w-none">
              <span className="font-medium text-[#2E2E2E]">{BRAND.founder}</span>
              <span>Founder &amp; {BRAND.role}</span>
            </div>
          </Reveal>

          {/* Story column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="text-sm font-medium text-[#C5621B]">About Me</p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#2E2E2E] text-balance sm:text-4xl">
              Hi, I am Uday Kiran. I started AI Work First to make AI genuinely usable for everyday work.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#595550]">
              <p>
                Across offices, small businesses, and homes in Telugu-speaking communities,
                capable, hardworking people keep hearing that AI will change everything—yet
                almost every resource online is built for coders or wrapped in intimidating
                jargon.
              </p>
              <p>
                I built <strong className="font-semibold text-[#2E2E2E]">AI Work First</strong>{' '}
                around a simpler idea: start with one real task you already do every week,
                and do it together. When someone sits beside you, speaks plainly in Telugu
                and everyday English, and sets up a workflow tailored to your actual desk,
                the hesitation fades quickly.
              </p>
              <p>
                My role as your Practical AI Coach is not to impress you with buzzwords. It
                is to listen carefully to how you work, remove technical friction, build
                clean no-code workflows with you, and remain available month after month as
                your skills grow.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E4DCD1] pt-8 sm:grid-cols-3">
              {COACHING_PRINCIPLES.map((principle) => (
                <div key={principle.title}>
                  <h3 className="font-sans text-sm font-semibold text-[#2E2E2E]">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#595550]">
                    {principle.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
