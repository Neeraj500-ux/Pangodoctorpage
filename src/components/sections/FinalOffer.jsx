import { Gift, ShieldCheck } from "lucide-react";
import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import Heading from "../ui/Heading";
import Button from "../ui/Button";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  eyebrow: "This is the easiest decision you’ll make today",
  heading: [
    { text: "Register today and " },
    { text: "Get bonuses worth ₹10,000/- absolutely free", tone: "accent" },
  ],
  subheading: "I’ve spent years and lakhs of rupees learning what actually works. Now, I’m sharing that knowledge with you for FREE",
  cardBadge: "Free bonus bundle",
  bundleImage: { src: "/images/bundle.svg", alt: "Free bonus bundle worth ₹10,000" },
  buttonLabel: "Yes — I want to join the challenge",
  cardNote: "Start your challenge today. Take the first step toward feeling clearer, more confident, and ready to take action.",
  cardSmallNote: "Limited spots available, if applicable.",
  riskEyebrow: "Your investment is 100% risk-free",
  riskHeading: "Because you shouldn’t have to “hope” this works, you should know it will.",
};
// =====================================================================

// Intrinsic image size (reserves space, prevents layout shift).
const IMAGE_W = 640;
const IMAGE_H = 400;

export default function FinalOffer() {
  return (
    <Section id="register" bg="bg-violet-50" width="max-w-3xl">
      {/* `capitalize` = first letter of every word is a capital */}
      <div className="capitalize">
        <Eyebrow>{content.eyebrow}</Eyebrow>
        <Heading
          parts={content.heading}
          className="mx-auto max-w-xl text-center text-2xl leading-tight sm:text-3xl lg:text-4xl"
        />
        <p className="mx-auto mt-4 max-w-lg text-center text-sm leading-relaxed text-slate-800 sm:text-base">
          {content.subheading}
        </p>

        {/* Offer card */}
        <div className="relative mt-12 overflow-hidden rounded-3xl bg-gradient-to-b from-violet-600 to-violet-950 px-5 pb-8 pt-12 text-center shadow-xl shadow-violet-900/20 sm:px-8 sm:pb-10">
          <span className="absolute left-1/2 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-xs font-bold tracking-wide text-violet-700 shadow-md ring-1 ring-violet-200 sm:text-sm">
            <Gift className="h-4 w-4" aria-hidden="true" />
            {content.cardBadge}
          </span>

          <img
            src={content.bundleImage.src}
            alt={content.bundleImage.alt}
            width={IMAGE_W}
            height={IMAGE_H}
            loading="lazy"
            decoding="async"
            className="mx-auto aspect-[8/5] w-full max-w-md rounded-2xl bg-violet-500/30 object-cover"
          />

          <div className="mx-auto mt-7 max-w-md">
            <Button variant="light" full>
              {content.buttonLabel}
            </Button>
          </div>

          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-violet-100 sm:text-base">
            {content.cardNote}
          </p>
          <p className="mt-3 text-xs font-medium tracking-wide text-violet-200">
            {content.cardSmallNote}
          </p>
        </div>

        {/* Risk-free guarantee */}
        <div className="mx-auto mt-8 flex max-w-xl flex-col items-center gap-3 rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-violet-200 sm:flex-row sm:gap-5 sm:p-7 sm:text-left">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <ShieldCheck className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold tracking-wide text-emerald-700">{content.riskEyebrow}</p>
            <h3 className="mt-1 font-heading text-lg font-bold leading-snug text-violet-900 sm:text-xl">
              {content.riskHeading}
            </h3>
          </div>
        </div>
      </div>
    </Section>
  );
}