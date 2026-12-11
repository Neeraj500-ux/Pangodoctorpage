import { memo } from "react";
import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import Heading from "../ui/Heading";
import CtaBlock from "../ui/CtaBlock";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// Background of the whole section. Change this one class to recolor it
// (e.g. "bg-violet-950", "bg-slate-900", "bg-indigo-950").
const SECTION_BG = "bg-violet-950";

// Intrinsic image size (reserves space, prevents layout shift).
const IMAGE_W = 1280;
const IMAGE_H = 720;

const content = {
  eyebrow: "Act now and get these high-value bonuses free",
  heading: [
    { text: "These bonuses alone are " },
    { text: "Worth more than the challenge", tone: "accent" },
  ],
  subheading:
    "These aren’t “nice-to-have” add-ons. They’re strategic tools built to help you move faster, get bigger wins, and lock in lasting results, even after the challenge ends.",
  bonuses: [
    {
      label: "Bonus #1",
      title: "The Doctor Authority Framework",
      text: "This bonus gives you the clarity and structure most doctors never have. It eliminates the guesswork and shows you exactly where to focus for the fastest results.",
      image: "/images/doctor-authority-framework-bonus.webp",
    },
    {
      label: "Bonus #2",
      title: "Ethical Patient Education System",
      text: "This is your shortcut to implementation. Instead of building everything from scratch, you plug in proven templates that remove friction and multiply your momentum.",
      image: "/images/ethical-patient-education-bonus.webp",
    },
  ],
  buttonLabel: "Yes — I want these results in just 3 days",
  note: "Join now and start seeing your progress in just 3 days.",
  smallNote: "No hidden fees. No credit card required.",
};
// =====================================================================

const BonusCard = memo(function BonusCard({ bonus, flip }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl bg-white shadow-xl shadow-violet-950/40 ring-1 ring-white/10">
      {/* Accent bar */}
      <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-violet-500 to-fuchsia-500" aria-hidden="true" />

      <div
        className={`grid items-center gap-6 p-6 pl-8 sm:gap-8 sm:p-8 sm:pl-10 md:grid-cols-[220px_1fr] ${flip ? "md:grid-cols-[1fr_220px]" : ""
          }`}
      >
        <div className={`relative ${flip ? "md:order-2" : ""}`}>
          <img
            src={bonus.image}
            alt={bonus.title}
            width={IMAGE_W}
            height={IMAGE_H}
            loading="lazy"
            decoding="async"
            className="mx-auto aspect-video w-full max-w-xl rounded-2xl bg-violet-100 object-contain transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none md:max-w-none"
          />
        </div>

        <div className={`text-center md:text-left ${flip ? "md:order-1" : ""}`}>
          <span className="inline-block rounded-full bg-violet-600 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-white">
            {bonus.label}
          </span>
          <h3 className="mt-3 font-heading text-xl font-extrabold uppercase leading-snug tracking-wide text-violet-900 sm:text-2xl">
            {bonus.title}
          </h3>
          <p className="mt-3 text-sm font-medium uppercase leading-relaxed tracking-wide text-slate-700 sm:text-[15px]">
            {bonus.text}
          </p>
        </div>
      </div>
    </article>
  );
});

export default function Bonuses() {
  return (
    <Section id="bonuses" bg={SECTION_BG}>
      <div className="uppercase">
        <Eyebrow dark>{content.eyebrow}</Eyebrow>
        <Heading
          dark
          parts={content.heading}
          className="mx-auto max-w-2xl text-center text-2xl uppercase leading-tight sm:text-3xl lg:text-4xl"
        />
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm font-medium uppercase leading-relaxed tracking-wide text-violet-100 sm:text-base">
          {content.subheading}
        </p>
      </div>

      <div className="stagger mx-auto mt-12 max-w-4xl space-y-6 sm:mt-14">
        {content.bonuses.map((b, i) => (
          <BonusCard key={b.title} bonus={b} flip={i % 2 === 1} />
        ))}
      </div>

      <div className="uppercase">
        <CtaBlock
          dark
          label={content.buttonLabel}
          note={content.note}
          smallNote={content.smallNote}
        />
      </div>
    </Section>
  );
}
