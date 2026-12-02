import { useEffect, useRef, useState } from "react";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// doctor("file name inside /public/images", "name shown on the photo")
const doctor = (file, name) => ({ src: encodeURI(`/images/${file}`), alt: name, name });

const content = {
  heading: "Worked With Doctors & Celebrities Like...",
  label: "AS SEEN WITH",
  showNames: true, // false = photos only, no names on them
  speed: 35, // auto-scroll speed in pixels per second
  resumeAfterMs: 1800, // how long it waits after you touch or scroll before moving again
  doctors: [
    doctor("_Dr BURZIN khan.webp", "Dr Burzin Khan"),
    doctor("Dr Ashish Jain.webp", "Dr Ashish Jain"),
    doctor("Dr Bhavna.webp", "Dr Bhavna"),
    doctor("Dr Bhushan.webp", "Dr Bhushan"),
    doctor("Dr Gulshan Rohra.webp", "Dr Gulshan Rohra"),
    doctor("Dr Joy.webp", "Dr Joy"),
    doctor("Dr Maitri.webp", "Dr Maitri"),
    doctor("Dr Mazda Turel.webp", "Dr Mazda Turel"),
    doctor("Dr Radhika, Singapore .webp", "Dr Radhika, Singapore"),
    doctor("Dr Rohra.webp", "Dr Rohra"),
    doctor("Dr Saijyot.webp", "Dr Saijyot"),
    doctor("Dr Zahir Kazi.webp", "Dr Zahir Kazi"),
    // These files have long names. Paste the full file name from /public/images, then remove the "//":
    // doctor("<full name of the Dr Danish file>.webp", "Dr Danish"),
    // doctor("<full name of the Dr Gayatri file>.webp", "Dr Gayatri Hattiangadi"),
    // doctor("<full name of the Dr Saijyot, Dr Ankit file>.webp", "Dr Saijyot, Dr Ankit & Dr Rahul"),
  ],
};
// =====================================================================

// The list is rendered several times so the loop never shows a gap, even on wide screens.
const COPIES = 4;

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
@keyframes gal-rise {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
.gal-hidden { opacity: 0; }
.gal-rise { animation: gal-rise .65s cubic-bezier(.22,1,.36,1) both; }

.gal-track {
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.gal-track::-webkit-scrollbar { display: none; }
.gal-track.is-dragging { cursor: grabbing; }
.gal-track.is-dragging img { pointer-events: none; }
.gal-track:focus-visible { outline: 2px solid #7c3aed; outline-offset: 4px; border-radius: .75rem; }

.gal-card {
  transition: transform .3s cubic-bezier(.22,1,.36,1), box-shadow .3s ease;
}
.gal-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 28px -14px rgba(76,29,149,.55);
}

@media (prefers-reduced-motion: reduce) {
  .gal-rise { animation: none !important; }
  .gal-hidden { opacity: 1; }
  .gal-card { transition: none; }
  .gal-card:hover { transform: none; }
}
`;

const edgeFade = "linear-gradient(to right, transparent, #000 3%, #000 97%, transparent)";

// One row. It scrolls by itself, but the person can swipe, drag, use the trackpad or keyboard
// at any time. Auto-scroll pauses while they do, then picks up again from where they stopped.
function MarqueeRow({ photos, reverse = false, speed, resumeAfterMs, showNames }) {
  const trackRef = useRef(null);
  const copyRef = useRef(null);
  const [failed, setFailed] = useState({});

  const shown = photos.filter((p) => !failed[p.src]);

  useEffect(() => {
    const el = trackRef.current;
    const copy = copyRef.current;
    if (!el || !copy) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dir = reverse ? -1 : 1;

    let L = 0; // width of one copy of the list = the distance after which the loop repeats
    let pos = 0; // exact (fractional) scroll position
    let lastSet = 0;
    let last = performance.now();
    let pausedUntil = 0;
    let hovering = false;
    let touching = false;
    let focused = false;
    let dragging = false;
    let visible = false;
    let startX = 0;
    let startScroll = 0;
    let raf = 0;

    // Keep the position inside the 2nd copy so there is always content on both sides.
    const normalize = (v) => {
      if (!L) return v;
      while (v < L) v += L;
      while (v >= 2 * L) v -= L;
      return v;
    };

    const applyWidth = (next) => {
      if (!next) return;
      const prev = L;
      L = next;
      pos = normalize(prev ? el.scrollLeft * (next / prev) : next);
      el.scrollLeft = pos;
      lastSet = el.scrollLeft;
    };

    const tick = (now) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;

      if (visible) {
        const canMove = !reduceMotion && !hovering && !touching && !focused && !dragging && now > pausedUntil && !document.hidden;
        if (canMove) {
          pos = normalize(pos + dir * speed * dt);
          el.scrollLeft = pos;
          lastSet = el.scrollLeft;
        } else {
          pos = el.scrollLeft;
          const wrapped = normalize(pos);
          if (wrapped !== pos) {
            if (dragging) startScroll += wrapped - pos;
            el.scrollLeft = wrapped;
            pos = wrapped;
            lastSet = wrapped;
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };

    // Any scroll we did not cause (swipe, momentum, trackpad, keys) pauses auto-scroll for a moment.
    const onScroll = () => {
      if (Math.abs(el.scrollLeft - lastSet) > 2) pausedUntil = performance.now() + resumeAfterMs;
    };

    const onEnter = (e) => { if (e.pointerType === "mouse") hovering = true; };
    const onLeave = (e) => { if (e.pointerType === "mouse") hovering = false; };

    const onDown = (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      el.classList.add("is-dragging");
      try { el.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    };
    const onMove = (e) => {
      if (!dragging) return;
      el.scrollLeft = startScroll - (e.clientX - startX);
    };
    const onUp = (e) => {
      if (!dragging) return;
      dragging = false;
      pausedUntil = performance.now() + resumeAfterMs;
      el.classList.remove("is-dragging");
      try { el.releasePointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    };

    const onTouchStart = () => { touching = true; };
    const onTouchEnd = () => {
      touching = false;
      pausedUntil = performance.now() + resumeAfterMs;
    };

    const onFocus = () => { focused = true; };
    const onBlur = () => { focused = false; pausedUntil = performance.now() + resumeAfterMs; };

    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0 });
    io.observe(el);

    const ro = new ResizeObserver(() => {
      const w = copy.offsetWidth;
      if (w !== L) applyWidth(w);
    });
    ro.observe(copy);
    applyWidth(copy.offsetWidth);

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    el.addEventListener("focus", onFocus);
    el.addEventListener("blur", onBlur);

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("focus", onFocus);
      el.removeEventListener("blur", onBlur);
    };
  }, [reverse, speed, resumeAfterMs, shown.length]);

  if (!shown.length) return null;

  return (
    <div
      ref={trackRef}
      tabIndex={0}
      role="region"
      aria-label="Photos with doctors. Swipe or use the arrow keys to scroll."
      className="gal-track flex"
      style={{ maskImage: edgeFade, WebkitMaskImage: edgeFade }}
    >
      {Array.from({ length: COPIES }, (_, c) => (
        <div
          key={c}
          ref={c === 0 ? copyRef : undefined}
          aria-hidden={c > 0 ? "true" : undefined}
          className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4"
        >
          {shown.map((p) => (
            <figure
              key={p.src}
              className="gal-card group relative h-44 w-32 shrink-0 overflow-hidden rounded-xl bg-violet-100 shadow-sm ring-1 ring-black/5 sm:h-56 sm:w-40 lg:h-72 lg:w-52"
            >
              <img
                src={p.src}
                alt={c === 0 ? p.alt : ""}
                loading="lazy"
                decoding="async"
                draggable={false}
                onError={() => setFailed((f) => ({ ...f, [p.src]: true }))}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              {showNames && p.name && (
                <figcaption className="absolute inset-x-0 bottom-0 line-clamp-2 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-2.5 pb-2 pt-8 text-xs font-semibold leading-tight text-white sm:px-3 sm:pb-2.5 sm:text-sm">
                  {p.name}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Gallery() {
  const [ref, inView] = useInView();
  const reveal = (delay) =>
    inView ? { className: "gal-rise", style: { animationDelay: `${delay}ms` } } : { className: "gal-hidden", style: {} };

  const head = reveal(0);
  const panel = reveal(150);

  const half = Math.ceil(content.doctors.length / 2);
  const rowOne = content.doctors.slice(0, half);
  const rowTwo = content.doctors.slice(half);

  return (
    <section className="scroll-mt-16 bg-violet-50 pb-4 pt-12 sm:pb-6 sm:pt-16 lg:pb-8 lg:pt-20">
      <style>{styles}</style>

      <div ref={ref}>
        <div className="px-4 sm:px-5">
          <h2
            className={`mx-auto max-w-2xl text-balance text-center font-heading text-3xl font-bold leading-tight text-violet-600 sm:text-4xl ${head.className}`}
            style={head.style}
          >
            {content.heading}
          </h2>
        </div>

        <div
          className={`mt-8 w-full space-y-3 border-y border-violet-100 bg-white/70 px-0 py-3 shadow-[0_12px_32px_-18px_rgba(76,29,149,0.45)] sm:space-y-4 sm:py-5 ${panel.className}`}
          style={panel.style}
        >
          <p className="px-4 text-center text-xs font-bold tracking-wide text-slate-500 sm:text-sm">{content.label}</p>
          <MarqueeRow photos={rowOne} speed={content.speed} resumeAfterMs={content.resumeAfterMs} showNames={content.showNames} />
          <MarqueeRow photos={rowTwo} reverse speed={content.speed} resumeAfterMs={content.resumeAfterMs} showNames={content.showNames} />
        </div>
      </div>
    </section>
  );
}