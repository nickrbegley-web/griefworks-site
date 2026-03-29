"use client";

import { useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqs: FaqItem[] = [
  {
    question: "How do I sign up to Grief Works app?",
    answer: "Email us at feedback@griefworkscourse.com and we'll help you!",
  },
  {
    question: "How do I gift this to someone going through loss?",
    answer: "Email us at feedback@griefworkscourse.com and we'll help you!",
  },
  {
    question: "Does Grief Works work on both iPhones and Android?",
    answer: "Email us at feedback@griefworkscourse.com and we'll help you!",
  },
  {
    question: "What if I'm not happy with my purchase?",
    answer: "Email us at feedback@griefworkscourse.com and we'll help you!",
  },
  {
    question: "Is the Grief Works app free?",
    answer: "Email us at feedback@griefworkscourse.com and we'll help you!",
  },
  {
    question: "What's the definition of grief?",
    answer: "Email us at feedback@griefworkscourse.com and we'll help you!",
  },
  {
    question: "What are the stages of grief?",
    answer: "Email us at feedback@griefworkscourse.com and we'll help you!",
  },
  {
    question: "Will grief ever go away?",
    answer: "Email us at feedback@griefworkscourse.com and we'll help you!",
  },
  {
    question: "What does grief do to your body?",
    answer: "Email us at feedback@griefworkscourse.com and we'll help you!",
  },
  {
    question: "Physical symptoms of grief: Why am I unable to cry?",
    answer: "Email us at feedback@griefworkscourse.com and we'll help you!",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="mx-auto max-w-3xl divide-y divide-warm-grey/20">
      {faqs.map((faq, index) => (
        <div key={index}>
          <button
            type="button"
            className="flex w-full items-center justify-between py-5 text-left font-medium text-dark-text transition-colors hover:text-sage cursor-pointer"
            onClick={() => toggle(index)}
            aria-expanded={openIndex === index}
          >
            <span className="pr-4 text-base sm:text-lg">{faq.question}</span>
            <svg
              className={`h-5 w-5 shrink-0 text-warm-grey transition-transform duration-200 ${
                openIndex === index ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {openIndex === index && (
            <div className="pb-5 text-warm-grey leading-relaxed">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
