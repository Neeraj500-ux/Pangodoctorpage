import { useEffect, useRef, useState } from "react";
import { FaBrain, FaCircleCheck, FaGears, FaRoute } from "react-icons/fa6";
import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import Heading from "../ui/Heading";
import CtaBlock from "../ui/CtaBlock";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// Put **two asterisks** around any words you want highlighted and bold.
// Use \n for a line break inside a paragraph.
// icon names must exist in iconMap (just below this block)
const content = {
  eyebrow: "HERE’S WHAT YOU’LL WALK AWAY WITH IN JUST 3 DAYS",
  heading: [
    { text: "By The End Of This Challenge You’ll Have Results " },
    { text: "You Can See, Feel, And Build On", tone: "brand" },
  ],
  subheading: "You’ll leave the challenge with **clarity and confidence** about the future of your practice.",
  cards: [
    {
      icon: "FaRoute",
      title: "You’ll Finally See The Real Path Forward",
      text: "Most doctors feel stuck because they are trying to fix **the wrong problem.**\nInside this challenge you will see **the structure HyperScalable practices actually use.**",
    },
    {
      icon: "FaGears",
      title: "You’ll Have A System Running In Your Practice",
      text: "Instead of relying only on consultations, you’ll understand how to activate **authority-based leverage.**",
    },
    {
      icon: "FaBrain",
      title: "You’ll Think HyperScalable Doctor",
      text: "You’ll begin seeing opportunities in your practice that were **invisible before.**",
    },
  ],
  buttonLabel: "Yes — I Want These Results In Just 3 Days",
};
// =====================================================================

// Maps the icon names written in the content block above to real icons
const iconMap = { FaRoute, FaGears, FaBrain };

// Turns **highlighted** words into bold, marker-style text
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? (
      <strong
        key={i}
        className="rounded bg-violet-200/70 px-1 font-extrabold text-violet-800 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]"
      >
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}

// Fires once when the element scrolls into view
function useInView(threshold = 0.12) {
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
@keyframes res-rise {
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: translateY(0); }
}
.res-hidden { opacity: 0; }
.res-rise { animation: res-rise .65s cubic-bezier(.22,1,.36,1) both; }

.res-card {
  transition: transform .3s cubic-bezier(.22,1,.36,1), box-shadow .3s ease;
}
.res-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 24px 40px -18px rgba(109,40,217,.5);
}
.res-icon { transition: transform .4s cubic-bezier(.34,1.56,.64,1); }
.res-card:hover .res-icon { transform: scale(1.1) rotate(-6deg); }

@media (prefers-reduced-motion: reduce) {
  .res-rise { animation: none !important; }
  .res-hidden { opacity: 1; }
  .res-card, .res-icon { transition: none; }
  .res-card:hover, .res-card:hover .res-icon { transform: none; }
}
`;

export default function Results() {
  const [ref, inView] = useInView();
  const reveal = (delay) =>
    inView ? { className: "res-rise", style: { animationDelay: `${delay}ms` } } : { className: "res-hidden", style: {} };

  const eyebrow = reveal(0);
  const heading = reveal(90);
  const sub = reveal(190);
  const cta = reveal(380 + content.cards.length * 130);

  return (
    <Section bg="bg-violet-50">
      <style>{styles}</style>

      <div ref={ref} className="relative isolate">
        {/* Soft background glow */}
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-violet-300/30 blur-3xl sm:h-80 sm:w-80" />

        {/* Header */}
        <div className={eyebrow.className} style={eyebrow.style}>
          <Eyebrow>{content.eyebrow}</Eyebrow>
        </div>

        <div className={heading.className} style={heading.style}>
          <Heading
            parts={content.heading}
            className="mx-auto max-w-3xl text-balance text-center text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl"
          />
        </div>

        <p
          className={`mx-auto mt-4 max-w-2xl text-balance text-center text-base leading-relaxed text-slate-700 sm:text-lg ${sub.className}`}
          style={sub.style}
        >
          <Rich text={content.subheading} />
        </p>

        {/* Cards: icon beside the text on phones and tablets, stacked on desktop */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {content.cards.map((card, i) => {
            const Icon = iconMap[card.icon];
            const a = reveal(320 + i * 130);
            return (
              <article
                key={card.title}
                className={`res-card relative flex items-start gap-4 overflow-hidden rounded-2xl bg-white p-5 shadow-lg shadow-violet-900/10 ring-1 ring-violet-200 sm:p-6 lg:flex-col lg:gap-0 lg:p-7 ${a.className}`}
                style={a.style}
              >
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-violet-500 via-violet-600 to-fuchsia-500" />

                <span className="res-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-violet-700 text-white shadow-md shadow-violet-600/30 sm:h-14 sm:w-14 lg:mb-5">
                  {Icon && <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />}
                </span>

                <div className="min-w-0 pr-5 lg:pr-0">
                  <h3 className="font-heading text-lg font-extrabold leading-snug text-violet-800 sm:text-xl">{card.title}</h3>
                  <p className="mt-2 whitespace-pre-line text-base leading-relaxed text-slate-700">
                    <Rich text={card.text} />
                  </p>
                </div>

                <FaCircleCheck className="absolute right-4 top-5 h-4 w-4 text-violet-300 lg:right-5 lg:top-6" aria-hidden="true" />
              </article>
            );
          })}
        </div>

        <div className={cta.className} style={cta.style}>
          <CtaBlock label={content.buttonLabel} />
        </div>
      </div>
    </Section>
  );
}