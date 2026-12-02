import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Section from "../ui/Section";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// NOTE: the original page did not show the answers. These are placeholders - edit them.
const content = {
  heading: "Frequently Asked Questions",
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
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <Section id="faq" bg="bg-violet-50" width="max-w-xl">
      <h2 className="text-center font-heading text-3xl sm:text-4xl font-bold text-slate-900">{content.heading}</h2>
      <div className="mt-8 space-y-2">
        {content.items.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={item.question} className="rounded-md border border-violet-200 bg-white">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex w-full items-center justify-between px-4 py-3 text-left text-base font-bold text-violet-800"
              >
                {item.question}
                <ChevronDown className={`h-4 w-4 text-slate-800 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && <p className="px-4 pb-4 text-base text-slate-700">{item.answer}</p>}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
