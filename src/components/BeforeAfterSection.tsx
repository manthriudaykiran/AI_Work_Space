import { useState } from 'react';
import { ArrowRight, CheckCircle2, CircleMinus } from 'lucide-react';
import { BEFORE_AFTER_WORKFLOWS } from '../config/brand';
import { Reveal } from './Reveal';

export function BeforeAfterSection() {
  const [activeId, setActiveId] = useState<string>(BEFORE_AFTER_WORKFLOWS[0].id);

  const activeWorkflow =
    BEFORE_AFTER_WORKFLOWS.find((w) => w.id === activeId) ?? BEFORE_AFTER_WORKFLOWS[0];

  return (
    <section id="before-after" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-[#C5621B]">Before &amp; After</p>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#2E2E2E] text-balance sm:text-4xl">
            What a calmer workday looks like once your first workflow is set up.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#595550]">
            Real examples of everyday tasks non-technical professionals bring to coaching.
            Select a workflow below to compare the manual routine with a guided, no-code setup.
          </p>
        </Reveal>

        {/* Interactive segmented filter tabs */}
        <Reveal delay={0.05} className="mt-10">
          <div
            role="tablist"
            aria-label="Example workplace workflows"
            className="flex flex-wrap gap-2 rounded-xl border border-[#E4DCD1] bg-[#EFE8DE]/70 p-1.5"
          >
            {BEFORE_AFTER_WORKFLOWS.map((workflow) => {
              const isSelected = workflow.id === activeWorkflow.id;
              return (
                <button
                  key={workflow.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${workflow.id}`}
                  id={`tab-${workflow.id}`}
                  onClick={() => setActiveId(workflow.id)}
                  className={`min-h-[44px] flex-1 sm:flex-initial rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FFFDF9] text-[#2E2E2E] shadow-xs border border-[#E4DCD1]'
                      : 'text-[#595550] hover:text-[#2E2E2E] border border-transparent'
                  }`}
                >
                  {workflow.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Before vs After comparison panel */}
        <div
          role="tabpanel"
          id={`panel-${activeWorkflow.id}`}
          aria-labelledby={`tab-${activeWorkflow.id}`}
          className="mt-8"
        >
          <p className="text-sm text-[#595550]">
            Common fit:{' '}
            <span className="font-medium text-[#2E2E2E]">{activeWorkflow.roleContext}</span>
          </p>

          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
            {/* Before card */}
            <div className="flex flex-col rounded-2xl border border-[#E4DCD1] bg-[#EFE8DE]/55 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#595550]">
                <CircleMinus className="h-4 w-4 text-[#595550]" aria-hidden="true" />
                <span>Before · Manual Habit</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-medium leading-snug text-[#2E2E2E] sm:text-2xl">
                {activeWorkflow.beforeTitle}
              </h3>

              <ol className="mt-6 space-y-4 border-t border-[#E4DCD1] pt-6">
                {activeWorkflow.beforeSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#595550]">
                    <span className="mt-0.5 text-xs font-semibold text-[#595550] tabular-nums">
                      0{index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* After card */}
            <div className="flex flex-col rounded-2xl border border-[#A8BFA3]/70 bg-[#EBF0E8]/75 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#465E42]">
                <CheckCircle2 className="h-4 w-4 text-[#465E42]" aria-hidden="true" />
                <span>After · Guided AI Workflow</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-medium leading-snug text-[#2E2E2E] sm:text-2xl">
                {activeWorkflow.afterTitle}
              </h3>

              <ol className="mt-6 space-y-4 border-t border-[#A8BFA3]/50 pt-6">
                {activeWorkflow.afterSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#2E2E2E]">
                    <span className="mt-0.5 text-xs font-semibold text-[#465E42] tabular-nums">
                      0{index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 rounded-xl border border-[#E4DCD1] bg-[#FFFDF9] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-relaxed text-[#2E2E2E]">
              <span className="font-semibold text-[#C5621B]">Practical takeaway: </span>
              {activeWorkflow.takeaway}
            </p>
            <a
              href="#contact"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#2E2E2E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#C5621B]"
            >
              <span>Share your own task</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
