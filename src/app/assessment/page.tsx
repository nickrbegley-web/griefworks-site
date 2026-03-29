"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/Button";

const griefOptions = [
  "Partner",
  "Parent",
  "Child",
  "Friend",
  "Sibling",
  "Unborn child",
  "Helping others through grief",
];

const meditationBenefits = [
  "A gentle, guided meditation to help you process pain",
  "Created by Julia Samuel MBE with over 35 years of experience",
  "Practise at your own pace — only 15 minutes",
  "Begin to transform your grief into a source of strength",
];

type Step = "welcome" | "question" | "results";

export default function AssessmentPage() {
  const [step, setStep] = useState<Step>("welcome");
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="flex min-h-[70vh] items-center bg-cream px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-2xl">
        {/* Welcome */}
        {step === "welcome" && (
          <div className="text-center">
            <h1 className="font-heading text-3xl font-semibold leading-tight text-dark-text sm:text-4xl">
              Take a Small First Step Towards Healing
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-warm-grey">
              This short 3-minute assessment will help us understand what
              you&apos;re going through so we can offer the right support for
              you.
            </p>
            <div className="mt-10">
              <button
                type="button"
                onClick={() => setStep("question")}
                className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-sage px-8 py-3.5 text-lg font-medium text-white transition-colors duration-200 hover:bg-sage/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
              >
                Begin Assessment
              </button>
            </div>
          </div>
        )}

        {/* Question */}
        {step === "question" && (
          <div>
            <h2 className="text-center font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
              Who are you grieving?
            </h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {griefOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelected(option)}
                  className={`cursor-pointer rounded-xl border-2 px-6 py-4 text-left text-base font-medium transition-all duration-150 ${
                    selected === option
                      ? "border-sage bg-sage/10 text-dark-text"
                      : "border-warm-grey/20 bg-white text-warm-grey hover:border-sage/50 hover:text-dark-text"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => {
                  if (selected) setStep("results");
                }}
                disabled={!selected}
                className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-sage px-8 py-3 text-base font-medium text-white transition-colors duration-200 hover:bg-sage/90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Results */}
        {step === "results" && (
          <div className="text-center">
            <h2 className="font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
              Thank you for completing the survey
            </h2>
            <p className="mt-4 text-warm-grey">
              We have a free meditation to help you get started on your healing
              journey.
            </p>

            {/* Meditation Offer Card */}
            <div className="mt-10 rounded-2xl border border-sage/20 bg-white p-8 text-left shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-sage">
                Free meditation
              </p>
              <h3 className="mt-2 font-heading text-xl font-semibold text-dark-text">
                Visualising Your Pain
              </h3>
              <p className="mt-1 text-sm text-warm-grey">
                A 15-minute guided audio practice
              </p>

              <blockquote className="mt-6 border-l-4 border-accent-gold pl-4 italic text-warm-grey">
                &ldquo;We must embrace pain and burn it as fuel for our
                journey.&rdquo;
                <footer className="mt-1 text-sm font-medium not-italic text-dark-text">
                  — Kenji Miyazawa
                </footer>
              </blockquote>

              <ul className="mt-6 space-y-3">
                {meditationBenefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-sm text-warm-grey"
                  >
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col items-center gap-4">
              <Button href="/get-support" size="lg">
                Get Support
              </Button>
              <Link
                href="/"
                className="text-sm text-warm-grey transition-colors hover:text-dark-text"
              >
                Return home
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
