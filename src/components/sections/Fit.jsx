import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import Heading from "../ui/Heading";
import CtaBlock from "../ui/CtaBlock";
import FitList from "./FitList";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// Each line is a list of parts. Mark emphasised words with bold: true.
const p = (text, bold = false) => ({ text, bold });

const content = {
  eyebrow: "LET’S GET ONE THING STRAIGHT, THIS CHALLENGE ISN’T FOR EVERYONE",
  heading: [
    { text: "Here’s " },
    { text: "Exactly Who Belongs ", tone: "accent" },
    { text: "Inside — And Who Shouldn’t Join", tone: "brand" },
  ],
  subheading:
    "I don’t want tire-kickers, excuse-makers, or spectators. This challenge is built for people who want real momentum, and are willing to show up for it. If that’s you, you’ll thrive here. If not, this isn’t your room.",
  forTitle: "THIS CHALLENGE IS FOR YOU IF...",
  notForTitle: "THIS CHALLENGE IS NOT FOR YOU IF...",
  forList: [
    [p("You’re tired of working "), p("8–12 hours every day", true)],
    [p("You’re struggling to "), p("grow your medical practice", true)],
    [p("You’re feeling "), p("stuck at the same income level", true)],
    [p("You’re experiencing "), p("physical and mental burnout", true)],
    [p("Your "), p("personal health", true), p(" is taking a backseat")],
    [p("Your "), p("family relationships", true), p(" are being affected by work")],
    [p("You’re unable to "), p("make time for yourself", true)],
    [p("You want to "), p("scale your practice but lack clarity and guidance", true)],
  ],
  notForList: [
    [p("You’re a "), p("hospital-only doctor", true), p(" with no plans to build or scale a private practice")],
    [p("You’re looking for "), p("quick marketing tricks", true), p(" instead of a sustainable growth strategy")],
    [p("You’re expecting "), p("overnight success without taking action", true)],
    [p("You’re unwilling to "), p("implement new strategies", true), p(" in your practice")],
    [p("You’re not ready to "), p("invest time and effort", true), p(" in your professional growth")],
    [p("You’re looking for shortcuts instead of "), p("building long-term stability", true)],
    [p("You’re unwilling to "), p("rethink your current approach", true), p(" to practice growth")],
  ],
  buttonLabel: "Yes — I Want These Results in Just 3 Days",
  note: "Join now and start seeing your progress in just 3 days.",
  smallNote: "No hidden fees. No credit card required.",
};
// =====================================================================


export default function Fit() {
  return (
    <Section bg="bg-violet-50" width="max-w-4xl">
      <div className="rounded-xl border border-violet-600 bg-violet-100/50 px-5 pt-10 sm:px-8">
        <Eyebrow>{content.eyebrow}</Eyebrow>
        <Heading parts={content.heading} className="mx-auto max-w-lg text-center text-3xl sm:text-4xl" />
        <p className="mx-auto mt-3 max-w-xl text-center text-base text-slate-800">{content.subheading}</p>

        <div className="stagger mt-8 grid gap-5 pb-8 md:grid-cols-2">
          <FitList type="for" title={content.forTitle} items={content.forList} />
          <FitList type="notFor" title={content.notForTitle} items={content.notForList} />
        </div>
      </div>

      <CtaBlock label={content.buttonLabel} note={content.note} smallNote={content.smallNote} />
    </Section>
  );
}
