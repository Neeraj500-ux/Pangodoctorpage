import { CalendarDays, Lock } from "lucide-react";
import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import Button from "../ui/Button";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  eyebrow: "This is your last chance to get in",
  headingStart: "The HYPER SCALABLE DOCTOR™ challenge starts on ",
  headingEnd: " and once we begin, doors are closed",
  text: "If you’re serious about building a HyperScalable medical practice, reserve your seat now.",
  buttonLabel: "Join the HyperScalable doctor challenge →",
  date: "27, 28 & 29 Nov 2026",
  doorsNote: "Doors close once we begin",
};
// =====================================================================

export default function LastChance() {
  return (
    <Section bg="bg-violet-50" width="max-w-4xl">
      {/* `capitalize` = first letter of every word is a capital */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-violet-800 to-violet-950 px-5 py-12 text-center capitalize shadow-xl shadow-violet-900/20 sm:px-10 sm:py-16">
        {/* soft decorative glow */}
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-fuchsia-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-violet-400/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative">
          <div className="[&_*]:!text-violet-200">
            <Eyebrow>{content.eyebrow}</Eyebrow>
          </div>

          <h2 className="mx-auto mt-3 max-w-2xl font-heading text-2xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            {content.headingStart}
            <span className="whitespace-nowrap rounded-lg bg-white/15 px-2 py-0.5 text-violet-100 sm:px-3">
              {content.date}
            </span>
            {content.headingEnd}
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-violet-100 sm:text-base">
            {content.text}
          </p>

          <ul className="mt-6 flex flex-col items-center justify-center gap-2 text-xs font-bold tracking-wide text-violet-100 sm:flex-row sm:gap-6 sm:text-sm">
            <li className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
              {content.date}
            </li>
            <li className="flex items-center gap-2">
              <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
              {content.doorsNote}
            </li>
          </ul>

          <div className="mx-auto mt-8 max-w-md">
            <Button size="md" variant="light" full>
              {content.buttonLabel}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}