import { CheckCircle2 } from "lucide-react";
import Section from "../ui/Section";
import Heading from "../ui/Heading";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  eyebrow: "YOU’VE TRIED EVERYTHING... EXCEPT THE THING THAT ACTUALLY WORKS",
  heading: [
    { text: "Introducing " },
    { text: "HYPER SCALABLE DOCTOR™ CHALLENGE ", tone: "brand" },
    { text: "That Turns Practice Pressure Into Stability - Faster!" },
  ],
  paragraphs: [
    "You don’t need another course. You don’t need complicated marketing strategies. You need a clear system that shows how modern HyperScalable practices actually work.",
    "That’s exactly what this challenge delivers.",
  ],
  listTitle: "Inside This 3-Day Experience You’ll Discover A Practical System That Helps Doctors:",
  list: [
    "Reduce dependence on OPD hours",
    "Build authority and credibility",
    "Activate ethical income streams",
    "Create long-term professional stability",
  ],
  image: { src: "/images/intro-doctor.svg", alt: "Doctor holding a tablet" },
};
// =====================================================================


export default function Introducing() {
  return (
    <Section width="max-w-4xl">
      <div className="grid items-center gap-8 rounded-2xl bg-violet-50 p-6 shadow-md shadow-violet-900/10 ring-1 ring-violet-200 md:grid-cols-[260px_1fr] md:p-10">
        <img src={content.image.src} alt={content.image.alt} className="mx-auto w-full max-w-[260px] rounded-xl object-cover shadow-md" />

        <div>
          <p className="text-sm font-medium text-violet-500">{content.eyebrow}</p>
          <Heading as="h2" parts={content.heading} className="mt-2 text-3xl" />
          <div className="mt-3 space-y-3 text-base text-slate-700">
            {content.paragraphs.map((text) => <p key={text}>{text}</p>)}
          </div>

          <div className="mt-4 rounded-lg border border-violet-200 bg-white p-4">
            <h3 className="text-base font-bold text-slate-900">{content.listTitle}</h3>
            <ul className="mt-3 space-y-2">
              {content.list.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-600" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
