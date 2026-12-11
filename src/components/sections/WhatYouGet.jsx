import { memo } from "react";
import { Download } from "lucide-react";
import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import Heading from "../ui/Heading";
import CtaBlock from "../ui/CtaBlock";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// `highlight: true` makes a card solid violet. Edit badge text / values per card.
// Intrinsic image size. Reserves space before the image loads (no layout shift).
const IMAGE_W = 480;
const IMAGE_H = 300;

const content = {
  eyebrow: "Everything you need to win, already built for you",
  heading: [
    { text: "Here’s exactly what you get inside " },
    { text: "The HYPER SCALABLE DOCTOR™ ", tone: "accent" },
    { text: "Challenge", tone: "brand" },
  ],
  subheading:
    "No guesswork. No overwhelm. Each part of this challenge is designed to remove friction, build momentum, and get you real results, even if you’ve tried and failed before.",
  items: [
    {
      title: "3 live training sessions",
      text: "Each day you’ll get a clear, simple mission that takes the confusion out of growth and replaces it with step-by-step execution you can follow in minutes, not hours.",
      badge: "Live sessions",
      value: "Value: ₹3999",
      free: false,
      highlight: true,
      image: "/images/three-live-training-sessions.webp",
    },
    {
      title: "Practical frameworks and checklists",
      text: "You don’t start from scratch. You simply fill in the blanks, follow the steps, and watch the results stack. These tools remove the “how do I start?” problem instantly.",
      badge: "Instant access",
      value: "Value: ₹2999",
      free: true,
      image: "/images/practical-frameworks-checklists.webp",
    },
    {
      title: "Private challenge community",
      text: "You’re not doing this alone. You’ll get access to a focused, supportive group of like-minded people who are moving fast, solving problems, and keeping each other accountable.",
      badge: "Instant access",
      value: "Value: ₹2999",
      free: true,
      image: "/images/private-challenge-community-Photoroom.webp",
    },
    {
      title: "Bonus training resources",
      text: "These short, punchy bonus sessions help you accelerate progress, solve common roadblocks, and get breakthroughs faster than you ever thought possible.",
      badge: "Instant access",
      value: "Value: ₹2999",
      free: true,
      image: "/images/bonus-training-resources.webp",
    },
    {
      title: "Implementation guidance",
      text: "We don’t let you fall behind. You’ll get daily checkpoints and momentum triggers that make staying consistent feel effortless, even on your busiest days.",
      badge: "Instant access",
      value: "Value: ₹2999",
      free: true,
      image: "/images/implementation-guidance.webp",
    },
    {
      title: "Lifetime access to challenge materials",
      text: "When the challenge ends, your tools don’t. You’ll unlock ongoing access to the resources you used, so you can revisit, refine, and rebuild whenever you want.",
      badge: "Instant access",
      value: "Value: ₹2999",
      free: true,
      image: "/images/lifetime-challenge-materials.webp",
    },
  ],
  freeLabel: "Free",
  buttonLabel: "Yes — I want these results in just 3 days",
  note: "Join now and start seeing your progress in just 3 days.",
  smallNote: "No hidden fees. No credit card required.",
};
// =====================================================================

// The pill at the bottom of each card (badge on the left, value on the right)
const ValuePill = memo(function ValuePill({ item, highlight }) {
  return (
    <div className="mt-auto flex flex-wrap overflow-hidden rounded-lg text-xs font-bold tracking-wide sm:text-sm">
      <span
        className={`flex min-w-0 flex-1 items-center gap-1.5 px-3 py-2.5 ${highlight ? "bg-violet-100 text-violet-800" : "bg-violet-100 text-violet-700"
          }`}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="truncate">{item.badge}</span>
      </span>
      <span
        className={`flex items-center justify-center gap-1.5 whitespace-nowrap px-3 py-2.5 ${highlight ? "bg-white text-violet-800" : "bg-violet-600 text-white"
          }`}
      >
        {item.free ? (
          <>
            <s className="text-[11px] opacity-80">{item.value}</s>
            <span className="text-violet-200">{content.freeLabel}</span>
          </>
        ) : (
          item.value
        )}
      </span>
    </div>
  );
});

const Card = memo(function Card({ item, index }) {
  const { highlight } = item;
  return (
    <article
      className={`flex h-full flex-col rounded-2xl p-5 shadow-sm ring-1 transition-shadow duration-200 hover:shadow-lg motion-reduce:transition-none sm:p-6 ${highlight
          ? "bg-violet-600 text-white ring-violet-600"
          : "bg-white text-slate-800 ring-violet-200"
        }`}
    >
      <img
        src={item.image}
        alt={item.title}
        width={IMAGE_W}
        height={IMAGE_H}
        loading="lazy"
        decoding="async"
        fetchpriority={index < 3 ? "auto" : "low"}
        className="-mt-12 mb-5 aspect-[8/5] w-full rounded-xl bg-violet-100 object-cover sm:-mt-14"
      />
      <h3
        className={`font-heading text-lg font-bold uppercase leading-snug tracking-wide sm:text-xl ${highlight ? "text-white" : "text-violet-800"
          }`}
      >
        {item.title}
      </h3>
      <p
        className={`mb-6 mt-3 text-sm font-medium uppercase leading-relaxed tracking-wide sm:text-[15px] ${highlight ? "text-violet-100" : "text-slate-700"
          }`}
      >
        {item.text}
      </p>
      <ValuePill item={item} highlight={highlight} />
    </article>
  );
});

export default function WhatYouGet() {
  return (
    <Section id="inside" bg="bg-violet-50">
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

      <div className="stagger mx-auto mt-16 grid max-w-6xl gap-x-6 gap-y-16 sm:grid-cols-2 sm:mt-20 lg:grid-cols-3">
        {content.items.map((item, i) => (
          <Card key={item.title} item={item} index={i} />
        ))}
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
