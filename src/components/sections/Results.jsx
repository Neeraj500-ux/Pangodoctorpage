import { CheckSquare } from "lucide-react";
import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import Heading from "../ui/Heading";
import CtaBlock from "../ui/CtaBlock";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  eyebrow: "HERE’S WHAT YOU’LL WALK AWAY WITH IN JUST IN JUST 3 DAYS",
  heading: [
    { text: "By The End Of This Challenge You’ll Have Results " },
    { text: "You Can See, Feel, And Build On", tone: "brand" },
  ],
  subheading: "You’ll leave the challenge with clarity and confidence about the future of your practice.",
  cards: [
    {
      title: "You’ll Finally See The Real Path Forward",
      text: "Most doctors feel stuck because they are trying to fix the wrong problem.\nInside this challenge you will see the structure HyperScalable practices actually use.",
    },
    {
      title: "You’ll Have A System Running In Your Practice",
      text: "Instead of relying only on consultations, you’ll understand how to activate authority-based leverage.",
    },
    {
      title: "You’ll Think HyperScalable Doctor",
      text: "You’ll begin seeing opportunities in your practice that were invisible before.",
    },
  ],
  buttonLabel: "Yes — I Want These Results in Just In 3 Days",
};
// =====================================================================


export default function Results() {
  return (
    <Section bg="bg-violet-50">
      <Eyebrow>{content.eyebrow}</Eyebrow>
      <Heading parts={content.heading} className="mx-auto max-w-2xl text-center text-3xl sm:text-4xl" />
      <p className="mt-2 text-center text-base text-slate-800">{content.subheading}</p>

      <div className="stagger mt-10 grid gap-5 md:grid-cols-3">
        {content.cards.map((card) => (
          <article key={card.title} className="rounded-xl bg-violet-100/60 p-5 shadow-md shadow-violet-900/10 ring-1 ring-violet-200">
            <CheckSquare className="h-7 w-7 fill-violet-600 text-white" />
            <h3 className="mt-3 font-heading text-lg font-bold text-violet-800">{card.title}</h3>
            <p className="mt-2 whitespace-pre-line text-base text-slate-800">{card.text}</p>
          </article>
        ))}
      </div>

      <CtaBlock label={content.buttonLabel} />
    </Section>
  );
}
