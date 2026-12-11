import { useEffect, useRef, useState } from "react";
import { FaBullseye, FaCircleCheck, FaHandHoldingMedical, FaHandshake, FaLightbulb } from "react-icons/fa6";
import Section from "../ui/Section";
import Heading from "../ui/Heading";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// Put **two asterisks** around any words you want highlighted and bold.
// The first paragraph is shown as the large opening line.
// Use \n for a line break inside a paragraph.
// icon names must exist in iconMap (just below this block)
const content = {
  heading: [
    { text: "The " },
    { text: "HYPER SCALABLE DOCTOR™ CHALLENGE ", tone: "brand" },
    { text: "A No-Nonsense System That Helps Doctors Build Authority And Stability" },
  ],
  paragraphs: [
    "This is not theory.",
    "This is a simple system designed for doctors who want **results without turning their clinic into a marketing business.**",
    "Because you don’t need **complicated funnels.**\nYou don’t need **aggressive marketing.**",
    "And you definitely don’t need to become a **“business expert.”**",
  ],
  listTitle: "Instead You Need:",
  list: [
    { text: "A Smarter Practice Model", icon: "FaLightbulb" },
    { text: "Authority-Based Positioning", icon: "FaBullseye" },
    { text: "Ethical Leverage Inside Your Existing Patient Base", icon: "FaHandshake" },
  ],
  image: { src: "/images/doctor-workflow-system.webp", alt: "Doctor presenting a practical workflow system" },
};
// =====================================================================

// Maps the icon names written in the content block above to real icons
const iconMap = { FaLightbulb, FaBullseye, FaHandshake };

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
function useInView(threshold = 0.15) {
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
@keyframes nn-rise {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes nn-float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-6px); }
}
.nn-hidden { opacity: 0; }
.nn-rise { animation: nn-rise .65s cubic-bezier(.22,1,.36,1) both; }
.nn-float { animation: nn-float 4s ease-in-out infinite; }

.nn-row {
  transition: transform .25s ease, background-color .25s ease;
}
.nn-row:hover {
  transform: translateX(4px);
  background-color: rgba(255,255,255,.22);
}

@media (prefers-reduced-motion: reduce) {
  .nn-rise, .nn-float { animation: none !important; }
  .nn-hidden { opacity: 1; }
  .nn-row { transition: none; }
  .nn-row:hover { transform: none; }
}
`;

export default function NoNonsense() {
  const [ref, inView] = useInView();
  const reveal = (delay) =>
    inView ? { className: "nn-rise", style: { animationDelay: `${delay}ms` } } : { className: "nn-hidden", style: {} };

  const [lead, ...rest] = content.paragraphs;

  const image = reveal(0);
  const heading = reveal(80);
  const leadAnim = reveal(180);
  const listCard = 200 + rest.length * 90 + 120;

  return (
    <Section width="max-w-5xl" className="pt-0">
      <style>{styles}</style>

      <div
        ref={ref}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-50 via-white to-violet-100 p-5 shadow-xl shadow-violet-900/10 ring-1 ring-violet-200 sm:p-8 lg:p-12"
      >
        {/* Soft background glow */}
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-violet-300/30 blur-3xl" />

        <div className="relative grid items-center gap-9 md:grid-cols-[1fr_250px] md:gap-10 lg:grid-cols-[1fr_340px] lg:gap-14">
          {/* Photo: on top for phones, on the right from tablets up */}
          <div
            className={`relative order-first mx-auto w-full max-w-[250px] sm:max-w-[290px] md:order-last md:max-w-none ${image.className}`}
            style={image.style}
          >
            <div aria-hidden="true" className="absolute inset-0 -translate-x-3 translate-y-3 rounded-2xl bg-violet-600 lg:-translate-x-4 lg:translate-y-4" />
            <img
              src={content.image.src}
              alt={content.image.alt}
              className="relative aspect-[4/5] w-full rounded-2xl bg-violet-100 object-contain p-1 shadow-lg ring-4 ring-white"
            />
            <span
              aria-hidden="true"
              className="nn-float absolute -right-3 -top-3 flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg ring-4 ring-white sm:h-14 sm:w-14"
            >
              <FaHandHoldingMedical className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>
          </div>

          {/* Text */}
          <div className="text-center md:text-left">
            <div className={heading.className} style={heading.style}>
              <Heading
                as="h2"
                parts={content.heading}
                className="text-balance text-2xl font-extrabold leading-tight sm:text-4xl"
              />
            </div>

            <p
              className={`mt-5 text-xl capitalize font-extrabold text-violet-700 sm:text-2xl ${leadAnim.className}`}
              style={leadAnim.style}
            >
              {lead}
            </p>

            <div className="mt-3 space-y-3 whitespace-pre-line text-base capitalize leading-relaxed text-slate-700 sm:text-lg">
              {rest.map((text, i) => {
                const a = reveal(260 + i * 90);
                return (
                  <p key={text} className={a.className} style={a.style}>
                    <Rich text={text} />
                  </p>
                );
              })}
            </div>

            {/* The three things the doctor actually needs */}
            <div
              className={`mt-5 rounded-2xl bg-gradient-to-br from-violet-600 to-violet-800 p-3.5 text-left shadow-lg shadow-violet-900/25 sm:p-4 ${reveal(listCard).className}`}
              style={reveal(listCard).style}
            >
              <h3 className="text-base font-extrabold text-white sm:text-lg">{content.listTitle}</h3>

              <ul className="mt-3 space-y-2 sm:space-y-2.5">
                {content.list.map(({ text, icon }, i) => {
                  const Icon = iconMap[icon];
                  const a = reveal(listCard + 120 + i * 90);
                  return (
                    <li
                      key={text}
                      className={`nn-row flex items-center gap-2.5 rounded-xl bg-white/15 px-2.5 py-2 ring-1 ring-white/20 sm:px-3 sm:py-2.5 ${a.className}`}
                      style={a.style}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-violet-700 shadow-sm">
                        {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
                      </span>
                      <span className="text-[13px] font-semibold leading-tight text-white sm:text-sm">{text}</span>
                      <FaCircleCheck className="ml-auto h-3.5 w-3.5 shrink-0 text-violet-200" aria-hidden="true" />
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
