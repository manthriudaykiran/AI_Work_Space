import { PROBLEMS } from '../config/brand';
import { Reveal } from './Reveal';

export function ProblemsSection() {
  return (
    <section id="problems" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-[#C5621B]">Why most people stay stuck</p>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#2E2E2E] text-balance sm:text-4xl">
            Watching AI videos is easy. Using AI on Monday morning is the hard part.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#595550]">
            You do not need another hundred bookmarks or a technical lecture. Most learners
            hesitate for four very ordinary reasons—and every one of them is solvable with
            calm, practical guidance.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-[#E4DCD1] pt-10 md:grid-cols-2 lg:gap-x-14 lg:gap-y-12">
          {PROBLEMS.map((problem, idx) => (
            <Reveal
              key={problem.index}
              delay={idx * 0.06}
              className="flex flex-col justify-between border-b border-[#E4DCD1] pb-8"
            >
              <div>
                <p className="font-display text-lg font-medium text-[#E07A2F] tabular-nums">
                  {problem.index}
                </p>
                <h3 className="mt-2 font-display text-xl font-medium leading-snug text-[#2E2E2E] sm:text-2xl">
                  {problem.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#595550]">
                  {problem.description}
                </p>
              </div>

              <div className="mt-6 rounded-xl bg-[#EBF0E8] px-4 py-3.5 text-sm leading-relaxed text-[#2E2E2E]">
                <span className="font-semibold text-[#465E42]">How we approach it: </span>
                {problem.reframe}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
