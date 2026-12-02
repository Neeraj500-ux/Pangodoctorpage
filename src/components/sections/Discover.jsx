import { Hourglass, Layers, Puzzle } from "lucide-react";
import Section from "../ui/Section";
import Heading from "../ui/Heading";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  eyebrow: "What You'll Learn", // small label above the heading (leave "" to hide it)
  heading: [
    { text: "Here Are 3 Groundbreaking Things You’ll " },
    { text: "Discover Inside This Challenge", tone: "brand" },
  ],
  cards: [
    {
      title: "The Real Reason Doctors Feel Trapped in Time-Based Practice",
      text: "The real reason most doctors feel trapped in time-based medical practice & simple shift that allows your credibility to start working for you.",
    },
    {
      title: "The Hyper Scalable Doctor™ Practice System",
      text: "The Hyper Scalable Doctor™ Challenge helps doctors build authority and additional income streams without damaging patient trust.",
    },
    {
      title: "A Plug-and-Play Ethical Leverage Structure",
      text: "A plug-and-play structure to activate ethical leverage in your practice, so you start building stability before burnout forces you to slow down.",
    },
  ],
};
// =====================================================================

// One icon per card, in the same order as the cards above
const icons = [Hourglass, Layers, Puzzle];

export default function Discover() {
  return (
    <Section id="discover" bg="bg-violet-50">
      <div className="relative isolate">
        {/* Soft background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-3rem] -z-10 h-64 w-[34rem] max-w-full -translate-x-1/2 rounded-full bg-violet-300/30 blur-3xl"
        />

        {/* Heading */}
        <div className="text-center">
          {content.eyebrow && (
            <p className="mx-auto inline-flex rounded-full border border-violet-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet-700 sm:px-4 sm:text-xs">
              {content.eyebrow}
            </p>
          )}
          <Heading
            parts={content.heading}
            className="mx-auto mt-3 max-w-xl text-balance text-2xl leading-tight sm:mt-4 sm:text-4xl"
          />
        </div>

        {/* Cards */}
        <div className="stagger mt-6 grid gap-3 sm:mt-10 sm:gap-5 md:grid-cols-3">
          {content.cards.map((card, i) => {
            const Icon = icons[i % icons.length];
            return (
              <article
                key={card.title}
                className="group relative overflow-hidden rounded-2xl border border-violet-100 bg-white p-4 shadow-md shadow-violet-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-900/10 sm:p-6"
              >
                {/* Top accent line */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#543BE4] to-[#8b7bf5]"
                />

                {/* Big faded number */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -top-3 select-none font-heading text-[5.5rem] font-extrabold leading-none text-violet-100/80 sm:-top-4 sm:text-[7rem]"
                >
                  {i + 1}
                </span>

                <div className="relative flex items-start gap-3 sm:block">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#543BE4] to-[#6C55F0] text-white shadow-lg shadow-[#543BE4]/30 transition duration-300 group-hover:scale-105 sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-[15px] font-bold leading-snug text-slate-900 sm:mt-5 sm:text-lg">
                    {card.title}
                  </h3>
                </div>

                <p className="relative mt-3 text-sm leading-relaxed text-slate-600 sm:mt-3 sm:text-base">
                  {card.text}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}