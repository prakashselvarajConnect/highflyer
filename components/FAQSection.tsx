"use client";

import { useId, useState } from "react";
import { FiMessageCircle, FiPlus } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import { btnOutlineNeon } from "@/components/ui/buttons";
import { faqs } from "@/lib/data";

function FAQItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <div
      className={`rounded-2xl border transition-all duration-300 ${
        open ? "neon-edge border-neon-500/40 bg-ink-800" : "border-white/10 bg-ink-950/60 hover:border-neon-500/30"
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-display text-base font-semibold text-white sm:px-7 sm:py-6 sm:text-lg"
        >
          {question}
          <span
            className={`grid size-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${
              open ? "rotate-45 bg-neon-500 text-ink-950" : "bg-white/5 text-white"
            }`}
          >
            <FiPlus aria-hidden />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-[15px] leading-relaxed text-ink-300 sm:px-7">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-ink-900 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Everything you need to know before starting your signage project. Can't find your answer? Our team is happy to help."
          />
          <div className="mt-8 flex items-center gap-4 rounded-2xl bg-ink-950 p-6 text-white">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-neon-500 text-xl text-ink-950">
              <FiMessageCircle aria-hidden />
            </span>
            <div className="flex-1">
              <p className="font-display font-bold">Still have questions?</p>
              <p className="text-sm text-ink-300">We reply within one business day.</p>
            </div>
          </div>
          <a href="#contact" className={`${btnOutlineNeon} mt-6`}>
            Contact Our Team
          </a>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
