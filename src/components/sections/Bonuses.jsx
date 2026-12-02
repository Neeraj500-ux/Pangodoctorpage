import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import Heading from "../ui/Heading";
import CtaBlock from "../ui/CtaBlock";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  eyebrow: "Act Now and Get These High-Value Bonuses Free",
  heading: [
    { text: "These Bonuses Alone Are " },
    { text: "Worth More Than The Challenge", tone: "accent" },
  ],
  subheading:
    "These aren’t “nice-to-have” add-ons. They’re strategic tools built to help you move faster, get bigger wins, and lock in lasting results, even after the challenge ends.",
  bonuses: [
    {
      label: "Bonus #1 - ",
      title: "The Doctor Authority Framework",
      text: "This bonus gives you the clarity and structure most doctors never have. It eliminates the guesswork and shows you exactly where to focus for the fastest results.",
      image: "/images/bonus-1.svg",
    },
    {
      label: "Bonus #2 - ",
      title: "Ethical Patient Education System",
      text: "This is your shortcut to implementation. Instead of building everything from scratch, you plug in proven templates that remove friction and multiply your momentum.",
      image: "/images/bonus-2.svg",
    },
  ],
  buttonLabel: "Yes — I Want These Results in Just 3 Days",
  note: "Join now and start seeing your progress in just 3 days.",
  smallNote: "No hidden fees. No credit card required.",
};
// =====================================================================


export default function Bonuses() {
  return (
    <Section id="bonuses" bg="bg-violet-50">
      <Eyebrow>{content.eyebrow}</Eyebrow>
      <Heading parts={content.heading} className="mx-auto max-w-xl text-center text-3xl sm:text-4xl" />
      <p className="mx-auto mt-3 max-w-xl text-center text-base text-slate-800">{content.subheading}</p>

      <div className="stagger mx-auto mt-10 max-w-3xl space-y-5">
        {content.bonuses.map((b) => (
          <article key={b.title} className="grid items-center gap-6 rounded-2xl bg-violet-100 p-8 ring-1 ring-violet-300 sm:grid-cols-[200px_1fr]">
            <img src={b.image} alt={b.title} className="w-full rounded-md object-cover" />
            <div>
              <h3 className="font-heading text-2xl font-bold">
                <span className="text-violet-400">{b.label}</span>
                <span className="text-violet-800">{b.title}</span>
              </h3>
              <p className="mt-2 text-base text-slate-800">{b.text}</p>
            </div>
          </article>
        ))}
      </div>

      <CtaBlock label={content.buttonLabel} note={content.note} smallNote={content.smallNote} />
    </Section>
  );
}
