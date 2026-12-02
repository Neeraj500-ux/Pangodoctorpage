import { Download } from "lucide-react";
import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import Heading from "../ui/Heading";
import CtaBlock from "../ui/CtaBlock";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// `highlight: true` makes a card solid violet. Edit badge text / values per card.
const kit = (n) => `/images/kit-${n}.svg`;

const content = {
  eyebrow: "EVERYTHING YOU NEED TO WIN, ALREADY BUILT FOR YOU",
  heading: [
    { text: "Here’s Exactly What You Get Inside " },
    { text: "The HYPER SCALABLE DOCTOR™ ", tone: "accent" },
    { text: "Challenge", tone: "brand" },
  ],
  subheading:
    "No guesswork. No overwhelm. Each part of this challenge is designed to remove friction, build momentum, and get you real results, even if you’ve tried and failed before.",
  items: [
    {
      title: "3 live training sessions",
      text: "Each day you’ll get a clear, simple mission that takes the confusion out of growth and replaces it with step-by-step execution you can follow in minutes, not hours.",
      badge: "LIVE SESSIONS",
      value: "VALUE: ₹3999",
      free: false,
      highlight: true,
      image: kit(1),
    },
    {
      title: "Practical frameworks and checklists",
      text: "You don’t start from scratch. You simply fill in the blanks, follow the steps, and watch the results stack. These tools remove the “how do I start?” problem instantly.",
      badge: "INSTANT ACCESS",
      value: "VALUE: ₹2999",
      free: true,
      image: kit(2),
    },
    {
      title: "Private challenge community",
      text: "You’re not doing this alone. You’ll get access to a focused, supportive group of like-minded people who are moving fast, solving problems, and keeping each other accountable.",
      badge: "INSTANT ACCESS",
      value: "VALUE: ₹2999",
      free: true,
      image: kit(3),
    },
    {
      title: "Bonus training resources",
      text: "These short, punchy bonus sessions help you accelerate progress, solve common roadblocks, and get breakthroughs faster than you ever thought possible.",
      badge: "INSTANT ACCESS",
      value: "VALUE: ₹2999",
      free: true,
      image: kit(4),
    },
    {
      title: "Implementation guidance",
      text: "We don’t let you fall behind. You’ll get daily checkpoints and momentum triggers that make staying consistent feel effortless, even on your busiest days.",
      badge: "INSTANT ACCESS",
      value: "VALUE: ₹2999",
      free: true,
      image: kit(5),
    },
    {
      title: "Lifetime access to challenge materials",
      text: "When the challenge ends, your tools don’t. You’ll unlock ongoing access to the resources you used, so you can revisit, refine, and rebuild whenever you want.",
      badge: "INSTANT ACCESS",
      value: "VALUE: ₹2999",
      free: true,
      image: kit(6),
    },
  ],
  freeLabel: "FREE",
  buttonLabel: "Yes — I Want These Results in Just 3 Days",
  note: "Join now and start seeing your progress in just 3 days.",
  smallNote: "No hidden fees. No credit card required.",
};
// =====================================================================


// The pill at the bottom of each card (badge on the left, value on the right)
function ValuePill({ item, highlight }) {
  return (
    <div className="mt-5 flex overflow-hidden rounded-lg text-sm font-bold">
      <span className={`flex flex-1 items-center gap-1.5 px-3 py-2.5 ${highlight ? "bg-violet-100 text-violet-800" : "bg-violet-100 text-violet-600"}`}>
        <Download className="h-4 w-4" /> {item.badge}
      </span>
      <span className={`flex items-center gap-1 px-3 ${highlight ? "bg-white text-violet-800" : "bg-violet-600 text-white"}`}>
        {item.free ? (
          <>
            <s className="text-[9px] opacity-80">{item.value}</s>
            <span className="text-violet-200">{content.freeLabel}</span>
          </>
        ) : (
          item.value
        )}
      </span>
    </div>
  );
}

export default function WhatYouGet() {
  return (
    <Section id="inside" bg="bg-violet-50">
      <Eyebrow>{content.eyebrow}</Eyebrow>
      <Heading parts={content.heading} className="mx-auto max-w-xl text-center text-3xl sm:text-4xl" />
      <p className="mx-auto mt-3 max-w-xl text-center text-base text-slate-800">{content.subheading}</p>

      <div className="stagger mt-16 grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {content.items.map((item) => (
          <article
            key={item.title}
            className={`rounded-xl p-5 ring-1 ${item.highlight ? "bg-violet-600 text-white ring-violet-600" : "bg-white text-slate-800 ring-violet-300"}`}
          >
            <img src={item.image} alt="" className="-mt-12 mb-4 w-full rounded-lg object-cover" />
            <h3 className={`font-heading text-xl font-bold ${item.highlight ? "text-white" : "text-violet-800"}`}>{item.title}</h3>
            <p className={`mt-3 text-base leading-relaxed ${item.highlight ? "text-violet-100" : "text-slate-700"}`}>{item.text}</p>
            <ValuePill item={item} highlight={item.highlight} />
          </article>
        ))}
      </div>

      <CtaBlock label={content.buttonLabel} note={content.note} smallNote={content.smallNote} />
    </Section>
  );
}
