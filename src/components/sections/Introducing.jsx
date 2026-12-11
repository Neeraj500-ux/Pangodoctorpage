import { useEffect, useRef, useState } from "react";
import { FaAward, FaClock, FaIndianRupeeSign, FaShieldHeart, FaStethoscope } from "react-icons/fa6";
import Section from "../ui/Section";
import Heading from "../ui/Heading";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// Write each important word with a capital letter, exactly as you want it shown.
// icon names must exist in iconMap (just below this block)
const content = {
  eyebrow: "You’ve Tried Everything... Except The Thing That Actually Works",
  heading: [
    { text: "Introducing " },
    { text: "HYPER SCALABLE DOCTOR™ CHALLENGE ", tone: "brand" },
    { text: "That Turns Practice Pressure Into Stability - Faster!" },
  ],
  paragraph:
    "You don’t need another course. You don’t need complicated marketing strategies. You need a clear system that shows how modern HyperScalable practices actually work.",
  highlight: "That’s Exactly What This Challenge Delivers.",
  listTitle: "Inside This 3-Day Experience You’ll Discover A Practical System That Helps Doctors:",
  list: [
    { text: "Reduce Dependence On OPD Hours", icon: "FaClock" },
    { text: "Build Authority And Credibility", icon: "FaAward" },
    { text: "Activate Ethical Income Streams", icon: "FaIndianRupeeSign" },
    { text: "Create Long-Term Professional Stability", icon: "FaShieldHeart" },
  ],
  image: { src: "/images/doctor-growth-opportunities.webp", alt: "Doctor exploring practice-growth opportunities" },
};
// =====================================================================

// Maps the icon names written in the content block above to real icons
const iconMap = { FaClock, FaAward, FaIndianRupeeSign, FaShieldHeart };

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
@keyframes intro-rise {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes intro-float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-6px); }
}
.intro-hidden { opacity: 0; }
.intro-rise { animation: intro-rise .65s cubic-bezier(.22,1,.36,1) both; }
.intro-float { animation: intro-float 4s ease-in-out infinite; }

.intro-tile {
  transition: transform .25s ease, box-shadow .25s ease, background-color .25s ease;
}
.intro-tile:hover {
  transform: translateY(-3px);
  background-color: #fff;
  box-shadow: 0 12px 24px -12px rgba(109,40,217,.45);
}

@media (prefers-reduced-motion: reduce) {
  .intro-rise, .intro-float { animation: none !important; }
  .intro-hidden { opacity: 1; }
  .intro-tile { transition: none; }
  .intro-tile:hover { transform: none; }
}
`;

export default function Introducing() {
  const [ref, inView] = useInView();
  const reveal = (delay) =>
    inView ? { className: "intro-rise", style: { animationDelay: `${delay}ms` } } : { className: "intro-hidden", style: {} };

  const image = reveal(0);
  const eyebrow = reveal(60);
  const heading = reveal(160);
  const body = reveal(260);
  const punch = reveal(340);
  const listCard = reveal(420);

  return (
    <Section width="max-w-5xl">
      <style>{styles}</style>

      <div
        ref={ref}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-50 via-white to-violet-100 p-5 shadow-xl shadow-violet-900/10 ring-1 ring-violet-200 sm:p-8 lg:p-12"
      >
        {/* Soft background glow */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-300/30 blur-3xl" />

        <div className="relative grid items-center gap-9 md:grid-cols-[250px_1fr] md:gap-10 lg:grid-cols-[340px_1fr] lg:gap-14">
          {/* Photo */}
          <div
            className={`relative mx-auto w-full max-w-[250px] sm:max-w-[290px] md:max-w-none ${image.className}`}
            style={image.style}
          >
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-violet-600 lg:translate-x-4 lg:translate-y-4" />
            <img
              src={content.image.src}
              alt={content.image.alt}
              className="relative aspect-[4/5] w-full rounded-2xl object-cover object-top shadow-lg ring-4 ring-white"
            />
            <span
              aria-hidden="true"
              className="intro-float absolute -left-3 -top-3 flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg ring-4 ring-white sm:h-14 sm:w-14"
            >
              <FaStethoscope className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>
          </div>

          {/* Text */}
          <div className="text-center md:text-left">
            <div className={eyebrow.className} style={eyebrow.style}>
              <p className="inline-block rounded-xl bg-violet-600/10 px-3.5 py-2 text-xs font-bold leading-snug text-violet-700 ring-1 ring-violet-200 sm:text-sm">
                {content.eyebrow}
              </p>
            </div>

            <div className={heading.className} style={heading.style}>
              <Heading
                as="h2"
                parts={content.heading}
                className="mt-4 text-balance text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl"
              />
            </div>

            <p className={`mt-4 text-base capitalize leading-relaxed text-slate-700 sm:text-lg ${body.className}`} style={body.style}>
              {content.paragraph}
            </p>

            <p
              className={`mt-3 text-lg font-extrabold text-violet-700 sm:text-xl md:border-l-4 md:border-violet-500 md:pl-3 ${punch.className}`}
              style={punch.style}
            >
              {content.highlight}
            </p>

            <div
              className={`mt-5 rounded-2xl bg-white p-3.5 text-left shadow-sm ring-1 ring-violet-200 sm:p-4 ${listCard.className}`}
              style={listCard.style}
            >
              <h3 className="text-sm font-extrabold leading-snug text-slate-900 sm:text-base">{content.listTitle}</h3>

              <ul className="mt-3 grid gap-2 sm:grid-cols-2 sm:gap-2.5">
                {content.list.map(({ text, icon }, i) => {
                  const Icon = iconMap[icon];
                  const item = reveal(500 + i * 90);
                  return (
                    <li
                      key={text}
                      className={`intro-tile flex items-center gap-2.5 rounded-xl bg-violet-50 px-2.5 py-2 ring-1 ring-violet-100 sm:px-3 sm:py-2.5 ${item.className}`}
                      style={item.style}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 text-white shadow-sm shadow-violet-600/30">
                        {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
                      </span>
                      <span className="text-[13px] font-semibold leading-tight text-slate-900 sm:text-sm">{text}</span>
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
