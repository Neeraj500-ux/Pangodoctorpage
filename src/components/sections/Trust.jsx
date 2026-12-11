import { BadgeCheck, Target } from "lucide-react";
import Section from "../ui/Section";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  heading: "Why you should trust me to lead this challenge",
  nameIntro: "My name is ",
  name: "Azhar Ali Sayed.",
  badge: "20+ years of experience",
  experience: "For over 20 years I’ve worked with thousands of patients and healthcare professionals.",
  missionTitle: "My mission is simple:",
  mission: [
    { text: "Helping doctors build ethical, HyperScalable practices", bold: true },
    { text: " that protect both their reputation and their future." },
  ],
  image: { src: "/images/azhar-ali-sayed.webp", alt: "Azhar Ali Sayed" },
};
// =====================================================================

// Intrinsic image size (reserves space, prevents layout shift).
const IMAGE_SIZE = 400;

export default function Trust() {
  return (
    <Section bg="bg-violet-50" width="max-w-5xl">
      {/* `capitalize` = first letter of every word is a capital */}
      <div className="grid items-center gap-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-violet-200 capitalize sm:p-10 md:grid-cols-[minmax(0,320px)_1fr] md:gap-12 lg:p-12">
        {/* Photo */}
        <div className="relative mx-auto">
          <div
            className="absolute -inset-3 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-400 opacity-30 blur-md"
            aria-hidden="true"
          />
          <div className="relative h-60 w-60 overflow-hidden rounded-full bg-violet-300 ring-4 ring-white shadow-lg sm:h-72 sm:w-72 md:h-80 md:w-80">
            <img
              src={content.image.src}
              alt={content.image.alt}
              width={IMAGE_SIZE}
              height={IMAGE_SIZE}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-violet-600 px-4 py-2 text-xs font-bold tracking-wide text-white shadow-md sm:text-sm">
            <BadgeCheck className="h-4 w-4" aria-hidden="true" />
            {content.badge}
          </span>
        </div>

        {/* Text */}
        <div className="mt-4 text-center md:mt-0 md:text-left">
          <h2 className="font-heading text-2xl font-extrabold leading-tight tracking-tight text-violet-700 sm:text-3xl lg:text-4xl">
            {content.heading}
          </h2>

          <p className="mt-5 text-lg font-medium text-slate-800 sm:text-xl">
            {content.nameIntro}
            <strong className="font-extrabold text-violet-800">{content.name}</strong>
          </p>

          <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-[17px]">
            {content.experience}
          </p>

          {/* Mission callout */}
          <div className="mt-6 rounded-2xl border-l-4 border-violet-600 bg-violet-50 p-5 text-left">
            <p className="flex items-center gap-2 text-sm font-bold tracking-wide text-violet-700">
              <Target className="h-5 w-5 shrink-0" aria-hidden="true" />
              {content.missionTitle}
            </p>
            <p className="mt-2 text-base leading-relaxed text-slate-800 sm:text-[17px]">
              {content.mission.map((part, i) =>
                part.bold ? (
                  <strong key={i} className="font-extrabold text-violet-900">
                    {part.text}
                  </strong>
                ) : (
                  <span key={i}>{part.text}</span>
                )
              )}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
