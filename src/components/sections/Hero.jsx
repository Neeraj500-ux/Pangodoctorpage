import { ArrowRight, Calendar, Clock, HeartPulse, Languages, Pill, Stethoscope, Video } from "lucide-react";
import Button from "../ui/Button";
import Heading from "../ui/Heading";
import Reveal from "../ui/Reveal";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  badge: "✨ 3-Day Hyper Scalable Doctor™ Challenge For Private Practice Doctors",
  headline: [
    { text: "How To Build " },
    { text: "Authority", tone: "brand" },
    { text: ", " },
    { text: "Patient Trust ", tone: "brand" },
    { text: "& " },
    { text: "Additional Income Up To 60 Lakhs per year ", tone: "brand" },
    { text: "In Next 3 Days " },
    {
      text: "Without Depending On Daily OPDs",
      tone: "brand",
      className:
        "rounded-md bg-violet-200/80 px-1.5 py-0.5 text-violet-900 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]",
    },
    { text: ", More Clinical Hours Or Aggressive Marketing" },
  ],
  subheadline:
    "A Simple, No-B.S. Challenge That Shows Doctors How To Build Ethical Leverage In Their Practice Step-by-step, Without Confusion Or Risking Professional Reputation.",
  infoLabels: { date: "Date", time: "Time", language: "Language", format: "Format" },
  event: {
    date: "27, 28 & 29 Nov 2026",
    time: "8:00 AM",
    language: "Hinglish",
    format: "Live On Zoom",
  },
  buttonLabel: "Join The 3-Day Hyper Scalable Doctor Challenge",
  buttonNote: "", // optional small line under the button, e.g. "Limited seats available"
  image: {
    src: "/images/Wockhardt.pptx.webp",
    alt: "Trainer with a group of private-practice doctors at Wockhardt Hospital",
  },
};
// =====================================================================

// The four details shown in the info strip
const infoCards = [
  { icon: Calendar, label: content.infoLabels.date, value: content.event.date },
  { icon: Clock, label: content.infoLabels.time, value: content.event.time },
  { icon: Languages, label: content.infoLabels.language, value: content.event.language },
  { icon: Video, label: content.infoLabels.format, value: content.event.format },
];

// Slightly smaller button on phones (normal size from "sm" screens up)
const ctaClass =
  "!min-h-[46px] !px-5 !py-2.5 !text-[15px] sm:!min-h-[52px] sm:!px-8 sm:!py-3.5 sm:!text-lg";

export default function Hero() {
  return (
    <section className="bg-medical relative isolate overflow-hidden bg-gradient-to-b from-violet-100 via-violet-50 to-white px-4 pb-8 pt-6 sm:px-6 sm:pb-24 sm:pt-16">
      {/* Background: soft glow + faded dot pattern */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-6rem] h-[28rem] w-[46rem] -translate-x-1/2 rounded-full bg-violet-300/30 blur-3xl" />
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(#7c3aed33_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      </div>

      {/* Decorative medical icons (hidden on small screens) */}
      <Stethoscope className="animate-float absolute left-[4%] top-24 hidden h-16 w-16 text-violet-300 lg:block" aria-hidden="true" />
      <HeartPulse className="animate-float absolute right-[5%] top-40 hidden h-14 w-14 text-violet-300 lg:block" aria-hidden="true" />
      <Pill className="animate-float absolute bottom-48 left-[7%] hidden h-12 w-12 text-violet-200 lg:block" aria-hidden="true" />

      <Reveal className="relative mx-auto max-w-6xl text-center">
        {/* Eyebrow badge (original style, a bit smaller on phones) */}
        <p className="mx-auto inline-flex max-w-full items-center gap-2 rounded-full border border-violet-300 bg-white px-3 py-1.5 text-xs font-semibold text-violet-700 sm:px-5 sm:py-2 sm:text-base">
          {content.badge}
        </p>

        {/* Headline */}
        <Heading
          as="h1"
          parts={content.headline}
          className="mx-auto mt-3 max-w-5xl text-balance text-[1.4rem] font-extrabold leading-[1.2] tracking-tight sm:mt-6 sm:text-3xl sm:leading-[1.18] md:text-4xl lg:text-5xl"
        />

        {/* Subheadline */}
        <p className="mx-auto mt-3 max-w-2xl text-sm font-bold leading-snug text-slate-600 sm:mt-6 sm:text-lg sm:leading-relaxed">
          {content.subheadline}
        </p>

        {/*
          Image, button and info strip share one flex column so we can change the order:
          phones  -> image, button, info cards
          sm+     -> info cards, button, image
        */}
        <div className="mt-5 flex flex-col sm:mt-10">
          {/* Image */}
          <div className="relative order-1 -mx-2 mt-0 w-[calc(100%+1rem)] max-w-5xl sm:order-3 sm:mx-auto sm:mt-14 sm:w-full">
            <div
              aria-hidden="true"
              className="absolute -inset-2 -z-10 rounded-[1.5rem] bg-gradient-to-tr from-violet-300/40 via-fuchsia-200/30 to-violet-200/40 blur-xl sm:-inset-4 sm:rounded-[2rem] sm:blur-2xl"
            />
            <div className="overflow-hidden rounded-xl bg-white p-1 shadow-lg shadow-violet-900/15 ring-1 ring-violet-100 sm:rounded-2xl sm:p-2.5 sm:shadow-xl">
              <img
                src={content.image.src}
                alt={content.image.alt}
                width={1920}
                height={897}
                loading="eager"
                fetchpriority="high"
                className="aspect-[1920/897] h-auto w-full rounded-lg object-cover object-center sm:rounded-xl"
              />
            </div>
          </div>

          {/* Call to action (always directly under the image on phones) */}
          <div className="order-2 mt-4 flex flex-col items-center gap-2 sm:mt-9 sm:gap-3">
            <Button size="md" className={ctaClass}>
              <span className="inline-flex items-center gap-2">
                {content.buttonLabel}
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </span>
            </Button>
            {content.buttonNote && <p className="text-xs font-medium text-slate-500 sm:text-sm">{content.buttonNote}</p>}
          </div>

          {/* Event details: compact 2x2 on phones, 4 across from sm up */}
          <dl className="order-3 mx-auto mt-4 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-violet-100 bg-violet-100 text-left shadow-md shadow-violet-900/5 sm:order-1 sm:mt-0 sm:grid-cols-4 sm:rounded-2xl sm:text-center sm:shadow-lg">
            {infoCards.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="grid grid-cols-[auto_1fr] items-center gap-x-1.5 gap-y-0.5 bg-white px-3 py-2.5 sm:flex sm:flex-col sm:gap-1 sm:px-3 sm:py-5"
              >
                <span className="grid h-4 w-4 place-items-center text-violet-600 sm:mb-1 sm:h-10 sm:w-10 sm:rounded-xl sm:bg-violet-50">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-violet-600 sm:text-[11px]">{label}</dt>
                <dd className="col-span-2 text-[13px] font-bold leading-tight text-slate-900 sm:col-auto sm:text-base">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
