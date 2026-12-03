import { BRAND } from '../config/brand';

export function Footer() {
  return (
    <footer className="border-t border-[#E4DCD1] bg-[#EFE8DE]/60 py-12">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#top"
              className="font-display text-xl font-medium tracking-tight text-[#2E2E2E]"
            >
              {BRAND.name}
            </a>
            <p className="mt-2 text-sm leading-relaxed text-[#595550]">
              Practical AI coaching and personalised no-code automation setup by{' '}
              {BRAND.founder}. Helping Telugu-speaking professionals, beginners, and curious
              learners put AI to work calmly.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-12 text-sm">
            <div>
              <p className="font-semibold text-[#2E2E2E]">Sections</p>
              <ul className="mt-3 space-y-2 text-[#595550]">
                <li>
                  <a href="#problems" className="hover:text-[#2E2E2E]">
                    Problems
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#2E2E2E]">
                    Services &amp; Pricing
                  </a>
                </li>
                <li>
                  <a href="#before-after" className="hover:text-[#2E2E2E]">
                    Before &amp; After
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#2E2E2E]">
                    Learn–Build–Earn
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#2E2E2E]">
                    About {BRAND.founder}
                  </a>
                </li>
                <li>
                  <a href="#faqs" className="hover:text-[#2E2E2E]">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-[#2E2E2E]">Direct Contact</p>
              <ul className="mt-3 space-y-2 text-[#595550]">
                <li>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#2E2E2E] tabular-nums"
                  >
                    WhatsApp: +91 80741 41026
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="break-all hover:text-[#2E2E2E]"
                  >
                    {BRAND.email}
                  </a>
                </li>
                <li className="pt-2 text-xs text-[#595550] tabular-nums">
                  {BRAND.pricing.setup} setup + {BRAND.pricing.monthly}/month
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E4DCD1] pt-6 text-xs text-[#595550] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BRAND.name}. Founded by {BRAND.founder}.</p>
          <p>Practical AI coaching in Telugu &amp; English · No coding required.</p>
        </div>
      </div>
    </footer>
  );
}
