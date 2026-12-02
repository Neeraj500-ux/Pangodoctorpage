import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import Button from "../ui/Button";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  eyebrow: "THIS IS YOUR LAST CHANCE TO GET IN",
  headingStart: "The HYPER SCALABLE DOCTOR™ Challenge Starts On ",
  headingEnd: " And Once We Begin, Doors Are Closed",
  text: "If you’re serious about building a HyperScalable medical practice, reserve your seat now.",
  buttonLabel: "JOIN THE HYPERSCALEABLE DOCTOR CHALLENGE →",
  date: "27,28 &29 Nov 2026",
};
// =====================================================================


export default function LastChance() {
  return (
    <Section bg="bg-violet-50" className="text-center">
      <Eyebrow>{content.eyebrow}</Eyebrow>
      <h2 className="mx-auto max-w-2xl font-heading text-4xl font-bold text-violet-600 sm:text-5xl">
        {content.headingStart}
        <span className="text-violet-400">{content.date}</span>
        {content.headingEnd}
      </h2>
      <p className="mt-4 text-base text-slate-800">{content.text}</p>
      <div className="mt-8">
        <Button size="md">{content.buttonLabel}</Button>
      </div>
    </Section>
  );
}
