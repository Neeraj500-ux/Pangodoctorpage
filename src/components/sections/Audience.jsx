import { useEffect, useRef, useState } from "react";
import { FaDroplet, FaTooth, FaBone, FaHeartPulse, FaBaby, FaVial, FaHandDots, FaPersonWalking, FaUserDoctor } from "react-icons/fa6";
import Section from "../ui/Section";
import Button from "../ui/Button";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// icon names must exist in iconMap (just below this block)
const content = {
  heading: "Who Is This 3-Day Challenge For?",
  subheading: "Built for doctors who want to grow their practice beyond the clinic walls.",
  specialties: [
    { label: "Diabetologist", icon: "FaDroplet" },
    { label: "Dentist", icon: "FaTooth" },
    { label: "Orthopedic", icon: "FaBone" },
    { label: "Cardiologists", icon: "FaHeartPulse" },
    { label: "Pediatricians", icon: "FaBaby" },
    { label: "Endocrinologist", icon: "FaVial" },
    { label: "Dermatologists", icon: "FaHandDots" },
    { label: "Physiotherapist", icon: "FaPersonWalking" },
    { label: "All Types of Surgeons", icon: "FaUserDoctor" },
  ],
  buttonTitle: "Join The 3-Day →",
  buttonSubtitle: "Hyper Scalable Doctor Challenge",
};
// =====================================================================

// Maps the icon names written in the content block above to real icons
const iconMap = { FaDroplet, FaTooth, FaBone, FaHeartPulse, FaBaby, FaVial, FaHandDots, FaPersonWalking, FaUserDoctor };

// Fires once when the element scrolls into view
function useInView(threshold = 0.2) {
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
@keyframes aud-rise {
  from { opacity: 0; transform: translateY(18px) scale(.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes aud-draw {
  from { stroke-dashoffset: 1; }
  to   { stroke-dashoffset: 0; }
}
@keyframes aud-float {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50%      { transform: translate3d(0, -22px, 0); }
}
@keyframes aud-shine {
  0%   { transform: translateX(-120%) skewX(-20deg); }
  60%, 100% { transform: translateX(260%) skewX(-20deg); }
}
@keyframes aud-pulse {
  0%   { box-shadow: 0 0 0 0 rgba(255,255,255,.45); }
  70%  { box-shadow: 0 0 0 16px rgba(255,255,255,0); }
  100% { box-shadow: 0 0 0 0 rgba(255,255,255,0); }
}

.aud-hidden { opacity: 0; }
.aud-rise { animation: aud-rise .6s cubic-bezier(.22,1,.36,1) both; }

.aud-ecg path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.aud-ecg.is-visible path {
  animation: aud-draw 2.2s cubic-bezier(.65,0,.35,1) .1s forwards;
}

.aud-orb { animation: aud-float 9s ease-in-out infinite; }

.aud-card {
  transition: transform .25s ease, background-color .25s ease, border-color .25s ease, box-shadow .25s ease;
}
.aud-card:hover {
  transform: translateY(-3px);
  background-color: rgba(255,255,255,.2);
  border-color: rgba(255,255,255,.45);
  box-shadow: 0 12px 28px -12px rgba(30,10,80,.55);
}
.aud-icon { transition: transform .35s cubic-bezier(.34,1.56,.64,1), background-color .25s ease, color .25s ease; }
.aud-card:hover .aud-icon {
  transform: scale(1.12) rotate(-6deg);
  background-color: #7c3aed;
  color: #fff;
}

.aud-cta { position: relative; border-radius: .75rem; animation: aud-pulse 2.4s ease-out infinite; }
.aud-cta::after {
  content: "";
  position: absolute; inset: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
  background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.55) 50%, transparent 70%);
  transform: translateX(-120%) skewX(-20deg);
  animation: aud-shine 3.6s ease-in-out 1s infinite;
  mix-blend-mode: overlay;
}
.aud-cta { overflow: hidden; transition: transform .2s ease; }
.aud-cta:hover { transform: translateY(-2px) scale(1.01); }
.aud-cta:active { transform: scale(.98); }

@media (prefers-reduced-motion: reduce) {
  .aud-rise, .aud-orb, .aud-cta, .aud-cta::after { animation: none !important; }
  .aud-hidden { opacity: 1; }
  .aud-ecg path { stroke-dashoffset: 0; animation: none !important; }
  .aud-card, .aud-icon { transition: none; }
}
`;

export default function Audience() {
  const [ref, inView] = useInView(0.15);
  const reveal = (delay) =>
    inView ? { className: "aud-rise", style: { animationDelay: `${delay}ms` } } : { className: "aud-hidden", style: {} };

  const head = reveal(0);
  const sub = reveal(120);
  const cta = reveal(250 + content.specialties.length * 70);

  return (
    <Section bg="bg-gradient-to-b from-violet-600 to-violet-900">
      <style>{styles}</style>

      <div ref={ref} className="relative isolate">
        {/* Soft floating light behind the content */}
        <div
          aria-hidden="true"
          className="aud-orb pointer-events-none absolute -left-10 -top-10 -z-10 h-48 w-48 rounded-full bg-fuchsia-400/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="aud-orb pointer-events-none absolute -bottom-10 -right-6 -z-10 h-56 w-56 rounded-full bg-indigo-300/25 blur-3xl"
          style={{ animationDelay: "-4s" }}
        />

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className={`font-heading text-3xl font-bold leading-tight text-white sm:text-4xl ${head.className}`}
            style={head.style}
          >
            {content.heading}
          </h2>

          {/* Heartbeat line draws itself once */}
          <svg
            aria-hidden="true"
            viewBox="0 0 240 36"
            className={`aud-ecg mx-auto mt-3 h-7 w-48 ${inView ? "is-visible" : ""}`}
            fill="none"
          >
            <path
              d="M0 18 H80 L92 18 L100 4 L112 32 L122 10 L130 18 H240"
              pathLength="1"
              stroke="rgba(255,255,255,.85)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <p
            className={`mt-3 text-base capitalize text-violet-100 sm:text-lg ${sub.className}`}
            style={sub.style}
          >
            {content.subheading}
          </p>
        </div>

        {/* Specialties */}
        <ul className="mx-auto mt-9 grid max-w-3xl grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-3">
          {content.specialties.map(({ label, icon }, i) => {
            const Icon = iconMap[icon];
            const item = reveal(250 + i * 70);
            return (
              <li
                key={label}
                className={`aud-card flex items-center gap-3 rounded-xl border border-white/20 bg-white/15 px-3.5 py-3 backdrop-blur-sm ${item.className}`}
                style={item.style}
              >
                <span className="aud-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-violet-600 shadow-sm">
                  {Icon && <Icon className="h-[18px] w-[18px]" aria-hidden="true" />}
                </span>
                <span className="text-base font-semibold leading-snug text-white">{label}</span>
              </li>
            );
          })}
        </ul>

        {/* Call to action */}
        <div className={`mx-auto mt-10 max-w-3xl ${cta.className}`} style={cta.style}>
          <div className="aud-cta">
            <Button variant="primary" full size="md" className="py-3.5">
              <span className="flex flex-col items-center gap-0.5 text-center">
                <span className="whitespace-nowrap text-lg font-bold leading-tight sm:text-xl">{content.buttonTitle}</span>
                <span className="text-sm font-medium leading-tight opacity-95 sm:text-base">{content.buttonSubtitle}</span>
              </span>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}