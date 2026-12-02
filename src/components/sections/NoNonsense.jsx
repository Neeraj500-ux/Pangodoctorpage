import { CheckCircle2 } from "lucide-react";
import Section from "../ui/Section";
import Heading from "../ui/Heading";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  heading: [
    { text: "The " },
    { text: "HYPER SCALABLE DOCTOR™ CHALLENGE ", tone: "brand" },
    { text: "A No-Nonsense System That Helps Doctors Build Authority And Stability" },
  ],
  // Each item is one paragraph. Use \n for a line break inside a paragraph.
  paragraphs: [
    "This is not theory.",
    "This is a simple system designed for doctors who want results without turning their clinic into a marketing business.",
    "Because you don’t need complicated funnels.\nYou don’t need aggressive marketing.",
    "And you definitely don’t need to become a “business expert.”",
  ],
  listTitle: "Instead You Need:",
  list: ["A smarter practice model", "Authority-based positioning", "Ethical leverage inside your existing patient base"],
  image: { src: "/images/nonsense-doctor.svg", alt: "Doctor with patients" },
};
// =====================================================================


export default function NoNonsense() {
  return (
    <Section width="max-w-4xl" className="pt-0">
      <div className="grid items-center gap-8 rounded-2xl bg-violet-50 p-6 shadow-md shadow-violet-900/10 ring-1 ring-violet-200 md:grid-cols-[1fr_230px] md:p-10">
        <div>
          <Heading as="h2" parts={content.heading} className="text-3xl" />
          <div className="mt-4 space-y-3 whitespace-pre-line text-base text-slate-700">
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

        <img src={content.image.src} alt={content.image.alt} className="mx-auto w-full max-w-[230px] rounded-xl object-cover shadow-md" />
      </div>
    </Section>
  );
}
