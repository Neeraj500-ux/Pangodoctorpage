import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import Heading from "../ui/Heading";
import CtaBlock from "../ui/CtaBlock";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  eyebrow: "HERE’S HOW WE TRANSFORM YOUR RESULTS IN JUST IN JUST 3 DAYS",
  heading: [
    { text: "A Simple, Predictable Daily Path That " },
    { text: "Gets You Real Wins ", tone: "accent" },
    { text: "Fast", tone: "brand" },
  ],
  subheading: "Every day of this challenge gives you one mission. Complete the mission, and you move one step closer to a HyperScalable practice.",
  days: [
    {
      day: "Day 1",
      title: "Why OPD Is The Real Risk",
      text: "Discover the hidden weakness of time-based medical practice and why authority is the real asset.",
      tags: ["Fast clarity", "Immediate awareness", "Zero guesswork"],
      image: "/images/day-1.svg",
    },
    {
      day: "Day 2",
      title: "Build The Hyper Scalable Doctor Framework",
      text: "Understand the structure modern practices use to build credibility and leverage.",
      tags: ["Structure", "Simplicity", "Momentum"],
      image: "/images/day-2.svg",
    },
    {
      day: "Day 3",
      title: "Activate Your Scalable Practice Model",
      text: "Learn how to activate ethical income streams and create stability beyond consultations.",
      tags: ["Activation", "Speed", "Visible results"],
      image: "/images/day-3.svg",
    },
  ],
  buttonLabel: "Yes — I Want These Results in Just 3 Days",
  closing:
    "Imagine waking up next week knowing exactly what to do, where to focus, and how to move the needle, without the stress, the guesswork, or the endless firefighting.",
};
// =====================================================================


export default function DailyPath() {
  return (
    <Section bg="bg-white">
      <Eyebrow>{content.eyebrow}</Eyebrow>
      <Heading parts={content.heading} className="mx-auto max-w-2xl text-center text-3xl sm:text-4xl md:text-5xl" />
      <p className="mx-auto mt-3 max-w-md text-center text-base text-slate-800">{content.subheading}</p>

      <div className="stagger mx-auto mt-10 max-w-3xl space-y-5">
        {content.days.map((d) => (
          <article key={d.day} className="grid items-center gap-6 rounded-xl bg-gradient-to-b from-violet-600 to-violet-950 p-6 sm:grid-cols-[210px_1fr]">
            <img src={d.image} alt={`${d.day}: ${d.title}`} className="w-full rounded-md bg-violet-100 p-2" />
            <div>
              <span className="inline-block rounded-full bg-white px-4 py-1 text-base font-bold text-violet-700">{d.day}</span>
              <h3 className="mt-3 font-heading text-2xl font-bold text-white">{d.title}</h3>
              <p className="mt-2 text-base text-violet-100">{d.text}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {d.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white/25 px-3 py-1 text-xs font-semibold italic text-white">{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <CtaBlock label={content.buttonLabel} note={content.closing} />
    </Section>
  );
}
