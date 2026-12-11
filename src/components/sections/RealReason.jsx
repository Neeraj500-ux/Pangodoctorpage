import { CheckCircle2 } from "lucide-react";
import Section from "../ui/Section";
import Heading from "../ui/Heading";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  eyebrow: "HERE’S THE REAL REASON THIS CHALLENGE WORKS WHEN EVERYTHING ELSE HAS FAILED",
  heading: [
    { text: "It’s Not About Doing More It’s About Using A System That " },
    { text: "Solves The Real Problem", tone: "accent" },
  ],
  intro: "Most doctors believe they need more patients.But the real issue is leverage.",
  introBold: "The HYPER SCALABLE DOCTOR™ CHALLENGE focuses on:",
  list: ["Authority", "Credibility", "Ethical monetization", "Long-term stability"],
  closing: "When those elements align, your practice becomes stronger instead of more exhausting.",
  image: { src: "/images/hyper-scalable-doctor-framework.webp", alt: "Presenter showing the Hyper Scalable Doctor framework" },
};
// =====================================================================


export default function RealReason() {
  return (
    <Section bg="bg-gradient-to-b from-violet-600 to-violet-900">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <p className="max-w-xs text-sm font-bold text-violet-200">{content.eyebrow}</p>
          <Heading as="h2" dark parts={content.heading} className="mt-3 text-3xl sm:text-4xl" />
          <p className="mt-4 text-base text-violet-100">
            {content.intro} <strong>{content.introBold}</strong>
          </p>
          <ul className="mt-4 space-y-2">
            {content.list.map((item) => (
              <li key={item} className="flex items-center gap-2 text-base text-white">
                <CheckCircle2 className="h-4 w-4 text-violet-300" /> {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-base text-violet-100">{content.closing}</p>
        </div>
        <img src={content.image.src} alt={content.image.alt} className="w-full rounded-2xl object-cover shadow-xl" />
      </div>
    </Section>
  );
}
