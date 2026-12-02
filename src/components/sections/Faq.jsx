import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import Section from "../ui/Section";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// NOTE: the original page did not show the answers. These are placeholders - edit them.
const content = {
  heading: "Frequently asked questions",
  subheading: "Quick answers to the most common questions.",
  items: [
    {
      question: "How long are the sessions?",
      answer: "Each live session starts at 08:00 AM on Zoom. Add the exact session length here.",
    },
    {
      question: "Will recordings be available?",
      answer: "Add your recording policy here (for example, replay access for registered doctors).",
    },
    {
      question: "Is this about marketing?",
      answer: "No. This challenge is about building authority and ethical leverage in your practice, without aggressive marketing.",
    },
  ],
};
// =====================================================================

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0); // first question open by default (use null for all closed)

  return (
    <Section id="faq" bg="bg-violet-50" width="max-w-2xl">
      {/* `capitalize` = first letter of every word is a capital */}
      <div className="capitalize">
        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-violet-100 text-violet-600">
            <HelpCircle className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-heading text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl lg:text-4xl">
            {content.heading}
          </h2>
          <p className="mt-2 text-sm text-slate-700 sm:text-base">{content.subheading}</p>
        </div>

        <div className="mt-8 space-y-3 sm:mt-10">
          {content.items.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;

            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl bg-white transition-shadow motion-reduce:transition-none ${isOpen
                    ? "shadow-md ring-2 ring-violet-500"
                    : "shadow-sm ring-1 ring-violet-200 hover:ring-violet-400"
                  }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-bold leading-snug text-violet-900 focus:outline-none focus-visible:bg-violet-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-600 sm:px-6 sm:py-5 sm:text-base"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen ? "bg-violet-600 text-white" : "bg-violet-100 text-violet-700"
                        }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""
                          }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </h3>

                {/* Smooth open/close using grid-rows trick */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-5 text-sm leading-relaxed text-slate-700 sm:px-6 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}