import { memo } from "react";
import { CheckCircle2, XCircle, UserCheck, UserX } from "lucide-react";
import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import Heading from "../ui/Heading";
import CtaBlock from "../ui/CtaBlock";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// Each line is a list of parts. Mark emphasised words with bold: true.
const p = (text, bold = false) => ({ text, bold });

const content = {
  eyebrow: "Let’s get one thing straight, this challenge isn’t for everyone",
  heading: [
    { text: "Here’s " },
    { text: "Exactly who belongs ", tone: "accent" },
    { text: "inside — and who shouldn’t join", tone: "brand" },
  ],
  subheading:
    "I don’t want tire-kickers, excuse-makers, or spectators. This challenge is built for people who want real momentum, and are willing to show up for it. If that’s you, you’ll thrive here. If not, this isn’t your room.",
  forTitle: "This challenge is for you if...",
  notForTitle: "This challenge is not for you if...",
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
  buttonLabel: "Yes — I want these results in just 3 days",
  note: "Join now and start seeing your progress in just 3 days.",
  smallNote: "No hidden fees. No credit card required.",
};
// =====================================================================

// Visual theme per column. Edit colors here.
const THEMES = {
  for: {
    HeaderIcon: UserCheck,
    ItemIcon: CheckCircle2,
    card: "ring-emerald-200",
    header: "bg-emerald-600 text-white",
    headerIconWrap: "bg-white/20",
    icon: "text-emerald-600",
    row: "hover:bg-emerald-50",
    bold: "text-emerald-800",
    label: "Good fit",
  },
  notFor: {
    HeaderIcon: UserX,
    ItemIcon: XCircle,
    card: "ring-rose-200",
    header: "bg-rose-600 text-white",
    headerIconWrap: "bg-white/20",
    icon: "text-rose-500",
    row: "hover:bg-rose-50",
    bold: "text-rose-800",
    label: "Not a fit",
  },
};

const FitColumn = memo(function FitColumn({ type, title, items }) {
  const t = THEMES[type];
  const { HeaderIcon, ItemIcon } = t;

  return (
    <section
      aria-label={t.label}
      className={`flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ${t.card}`}
    >
      <header className={`flex items-center gap-3 px-4 py-4 sm:px-6 ${t.header}`}>
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${t.headerIconWrap}`}>
          <HeaderIcon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="font-heading text-sm font-bold uppercase leading-snug tracking-wider sm:text-base">
          {title}
        </h3>
      </header>

      <ul className="flex-1 divide-y divide-slate-100 p-2 sm:p-3">
        {items.map((parts, i) => (
          <li
            key={i}
            className={`flex items-start gap-3 rounded-lg px-2 py-3 transition-colors motion-reduce:transition-none sm:px-3 ${t.row}`}
          >
            <ItemIcon className={`mt-0.5 h-5 w-5 shrink-0 ${t.icon}`} aria-hidden="true" />
            <span className="text-sm font-medium uppercase leading-relaxed tracking-wide text-slate-700 sm:text-[15px]">
              {parts.map((part, j) =>
                part.bold ? (
                  <strong key={j} className={`font-extrabold ${t.bold}`}>
                    {part.text}
                  </strong>
                ) : (
                  <span key={j}>{part.text}</span>
                )
              )}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
});

export default function Fit() {
  return (
    <Section bg="bg-violet-50" width="max-w-5xl">
      <div className="rounded-3xl bg-white/70 px-4 py-8 shadow-sm ring-1 ring-violet-200 sm:px-8 sm:py-12">
        <div className="uppercase">
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <Heading
            parts={content.heading}
            className="mx-auto max-w-2xl text-center text-2xl uppercase leading-tight sm:text-3xl lg:text-4xl"
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm font-medium uppercase leading-relaxed tracking-wide text-slate-800 sm:text-base">
            {content.subheading}
          </p>
        </div>

        <div className="stagger mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 md:gap-6">
          <FitColumn type="for" title={content.forTitle} items={content.forList} />
          <FitColumn type="notFor" title={content.notForTitle} items={content.notForList} />
        </div>
      </div>

      <div className="uppercase">
        <CtaBlock
          label={content.buttonLabel}
          note={content.note}
          smallNote={content.smallNote}
        />
      </div>
    </Section>
  );
}