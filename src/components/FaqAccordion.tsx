"use client";

import { useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqs: FaqItem[] = [
  {
    question: "Who is Grief Works for?",
    answer:
      "Grief Works is for anyone who is grieving the loss of a loved one, whether that loss was recent or many years ago. It is also helpful for those supporting someone through grief. Our programme is designed to meet you wherever you are in your grief journey.",
  },
  {
    question: "What will I get in the programme?",
    answer:
      "You will get 28 guided sessions with Julia Samuel MBE, 60+ tools for emotional relief, daily live meditations, weekly group meet-ups, monthly Q&A sessions with Julia, 1-to-1 live chat with qualified bereavement counsellors, morning and evening reflections, and access to a supportive private community.",
  },
  {
    question: "How does the programme work day to day?",
    answer:
      "Each day you can engage with a guided session at your own pace, join a live meditation, use the emotional relief tools whenever you need them, and connect with the community. The programme is designed to fit around your life — you can do as much or as little as feels right for you.",
  },
  {
    question:
      'Will this help if I feel overwhelmed, numb, or like I am not coping "normally"?',
    answer:
      "Yes. There is no 'normal' way to grieve. Whether you feel overwhelmed, numb, angry, guilty, or anything else, Grief Works is designed to meet you where you are. Julia Samuel has over 35 years of experience helping people through every kind of grief response.",
  },
  {
    question: "How do I gift this to someone who is going through loss?",
    answer:
      "You can purchase a gift subscription for someone you care about. Simply email us at feedback@griefworks.com and we will help you set up a gift membership for your loved one.",
  },
  {
    question: "Does Grief Works work on both iPhones and Android phones?",
    answer:
      "Yes, Grief Works is available on both iPhone (iOS) and Android devices. You can download it from the Apple App Store or Google Play Store.",
  },
  {
    question: "How does the 30 day money back guarantee work?",
    answer:
      "We want you to feel completely confident in trying Grief Works. If for any reason you are not satisfied within the first 30 days, simply email us at feedback@griefworks.com and we will issue a full refund — no questions asked.",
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
