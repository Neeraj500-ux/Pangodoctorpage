import { useEffect, useRef, useState } from "react";
import { FaCircleCheck, FaDiagramProject, FaRocket, FaTriangleExclamation } from "react-icons/fa6";
import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import Heading from "../ui/Heading";
import CtaBlock from "../ui/CtaBlock";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// Put **two asterisks** around any words you want highlighted and bold.
// Write every word with a capital letter, exactly as you want it shown.
// icon names must exist in iconMap (just below this block)
const content = {
  eyebrow: "HERE’S HOW WE TRANSFORM YOUR RESULTS IN JUST 3 DAYS",
  heading: [
    { text: "A Simple, Predictable Daily Path That " },
    { text: "Gets You Real Wins ", tone: "accent" },
    { text: "Fast", tone: "brand" },
  ],
  subheading: "Every Day Of This Challenge Gives You **One Mission.** Complete The Mission, And You Move One Step Closer To A HyperScalable Practice.",
  days: [
    {
      day: "Day 1",
      icon: "FaTriangleExclamation",
      title: "Why OPD Is The Real Risk",
      text: "Discover The Hidden Weakness Of Time-Based Medical Practice And Why **Authority Is The Real Asset.**",
      tags: ["Fast Clarity", "Immediate Awareness", "Zero Guesswork"],
      image: "/images/day-1-opd-risk.webp",
    },
    {
      day: "Day 2",
      icon: "FaDiagramProject",
      title: "Build The Hyper Scalable Doctor Framework",
      text: "Understand The Structure Modern Practices Use To Build **Credibility And Leverage.**",
      tags: ["Structure", "Simplicity", "Momentum"],
      image: "/images/doctor-presenting-practice-flowchart.webp",
    },
    {
      day: "Day 3",
      icon: "FaRocket",
      title: "Activate Your Scalable Practice Model",
      text: "Learn How To Activate **Ethical Income Streams** And Create Stability Beyond Consultations.",
      tags: ["Activation", "Speed", "Visible Results"],
      image: "/images/day-3-scalable-practice-model.webp",
    },
  ],
  buttonLabel: "Yes — I Want These Results In Just 3 Days",
  closing:
    "Imagine Waking Up Next Week Knowing Exactly What To Do, Where To Focus, And How To Move The Needle, Without The Stress, The Guesswork, Or The Endless Firefighting.",
};
// =====================================================================

// Maps the icon names written in the content block above to real icons
const iconMap = { FaTriangleExclamation, FaDiagramProject, FaRocket };

// Turns **highlighted** words into bold text. `dark` is for text on the violet cards.
function Rich({ text, dark = false }) {
  const cls = dark
    ? "font-extrabold text-white underline decoration-violet-300 decoration-2 underline-offset-4"
    : "rounded bg-violet-100 px-1 font-extrabold text-violet-800 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]";
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? (
      <strong key={i} className={cls}>
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}

// Fires once when the element scrolls into view
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

const styles = `
@keyframes dp-rise {
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes dp-draw {
  from { transform: scaleY(0); }
  to   { transform: scaleY(1); }
}
@keyframes dp-pop {
  from { opacity: 0; transform: scale(.4); }
  to   { opacity: 1; transform: scale(1); }
}
.dp-hidden { opacity: 0; }
.dp-rise { animation: dp-rise .65s cubic-bezier(.22,1,.36,1) both; }
.dp-pop { animation: dp-pop .5s cubic-bezier(.34,1.56,.64,1) both; }

/* The timeline line draws itself down the page, ahead of the cards */
.dp-line { transform: scaleY(0); transform-origin: top; }
.dp-line.on { animation: dp-draw 1.6s cubic-bezier(.65,0,.35,1) .25s both; }

.dp-card {
  transition: transform .3s cubic-bezier(.22,1,.36,1), box-shadow .3s ease;
}
.dp-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 28px 48px -22px rgba(76,29,149,.7);
}
.dp-img { transition: transform .5s cubic-bezier(.22,1,.36,1); }
.dp-card:hover .dp-img { transform: scale(1.04); }

@media (prefers-reduced-motion: reduce) {
  .dp-rise, .dp-pop, .dp-line.on { animation: none !important; }
  .dp-hidden { opacity: 1; }
  .dp-line { transform: none; }
  .dp-card, .dp-img { transition: none; }
  .dp-card:hover, .dp-card:hover .dp-img { transform: none; }
}
`;

export default function DailyPath() {
  const [ref, inView] = useInView();
  const reveal = (delay, kind = "dp-rise") =>
    inView ? { className: kind, style: { animationDelay: `${delay}ms` } } : { className: "dp-hidden", style: {} };

  const eyebrow = reveal(0);
  const heading = reveal(90);
  const sub = reveal(190);
  const cta = reveal(450 + content.days.length * 380);

  return (
    <Section bg="bg-white">
      <style>{styles}</style>

      <div ref={ref}>
        {/* Header */}
        <div className={eyebrow.className} style={eyebrow.style}>
          <Eyebrow>{content.eyebrow}</Eyebrow>
        </div>

        <div className={heading.className} style={heading.style}>
          <Heading
            parts={content.heading}
            className="mx-auto max-w-3xl text-balance text-center text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl"
          />
        </div>

        <p
          className={`mx-auto mt-4 max-w-xl text-balance text-center text-base leading-relaxed text-slate-700 sm:text-lg ${sub.className}`}
          style={sub.style}
        >
          <Rich text={content.subheading} />
        </p>

        {/* Timeline: the days really are in order, so each one gets a number on the line */}
        <div className="relative mx-auto mt-12 max-w-4xl">
          <div
            aria-hidden="true"
            className={`dp-line absolute bottom-10 left-[15px] top-8 w-0.5 rounded-full bg-gradient-to-b from-violet-600 via-violet-400 to-violet-200 sm:left-[19px] ${inView ? "on" : ""}`}
          />

          <ol className="space-y-6 sm:space-y-8">
            {content.days.map((d, i) => {
              const Icon = iconMap[d.icon];
              const node = reveal(350 + i * 380, "dp-pop");
              const card = reveal(400 + i * 380);
              return (
                <li key={d.day} className="relative pl-12 sm:pl-16">
                  {/* Number on the line */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-sm font-extrabold text-white shadow-lg shadow-violet-600/40 ring-4 ring-white sm:top-6 sm:h-10 sm:w-10 sm:text-base ${node.className}`}
                    style={node.style}
                  >
                    {i + 1}
                  </span>

                  <article
                    className={`dp-card relative grid items-center gap-5 overflow-hidden rounded-2xl bg-gradient-to-b from-violet-600 to-violet-950 p-5 shadow-xl shadow-violet-900/25 ring-1 ring-white/10 sm:grid-cols-[190px_1fr] sm:gap-7 sm:p-6 lg:grid-cols-[240px_1fr] ${card.className}`}
                    style={card.style}
                  >
                    {/* Glow inside the card */}
                    <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-fuchsia-400/20 blur-3xl" />

                    <div className="relative mx-auto w-full max-w-[260px] overflow-hidden rounded-xl bg-violet-100 p-2 shadow-lg ring-1 ring-white/20 sm:max-w-none">
                      <img src={d.image} alt={`${d.day}: ${d.title}`} className="dp-img w-full rounded-lg" />
                    </div>

                    <div className="relative">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-sm font-extrabold text-violet-700 shadow-sm sm:text-base">
                        {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
                        {d.day}
                      </span>

                      <h3 className="mt-3 font-heading text-xl font-extrabold leading-snug text-white sm:text-2xl">{d.title}</h3>
                      <p className="mt-2 text-base leading-relaxed text-violet-100 sm:text-lg">
                        <Rich text={d.text} dark />
                      </p>

                      <ul className="mt-4 flex flex-wrap gap-2">
                        {d.tags.map((tag) => (
                          <li
                            key={tag}
                            className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/25 sm:text-sm"
                          >
                            <FaCircleCheck className="h-3 w-3 text-violet-200" aria-hidden="true" />
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>

        <div className={cta.className} style={cta.style}>
          <CtaBlock label={content.buttonLabel} note={content.closing} />
        </div>
      </div>
    </Section>
  );
}
