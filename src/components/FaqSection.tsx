import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../config/brand';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faqs" className="border-y border-[#E4DCD1] bg-[#FFFDF9] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <p className="text-sm font-medium text-[#C5621B]">Frequently Asked Questions</p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#2E2E2E] text-balance sm:text-4xl">
              Clear answers before we ever start.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#595550]">
              If you are wondering whether practical AI coaching fits your role, language
              comfort, or schedule, here are honest answers to the most common questions.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-8">
            <div className="divide-y divide-[#E4DCD1] border-y border-[#E4DCD1]">
              {FAQS.map((faq, index) => {
                const isOpen = openIndex === index;
                const answerId = `faq-answer-${index}`;

                return (
                  <div key={faq.question}>
                    <h3>
                      <button
                        type="button"
                        onClick={() => toggleIndex(index)}
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left font-sans text-base font-medium text-[#2E2E2E] transition-colors duration-150 hover:text-[#C5621B] cursor-pointer sm:text-[17px]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#595550] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#C5621B]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={answerId}
                        className="pb-6 pr-8 text-[15px] leading-relaxed text-[#595550]"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
