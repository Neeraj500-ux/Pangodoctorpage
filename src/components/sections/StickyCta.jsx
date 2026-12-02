import { useEffect, useState } from "react";
import Button from "../ui/Button";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// Bottom bar shown on phones only.
const content = {
  title: "3-Day Hyper Scalable Doctor™ Challenge",
  buttonLabel: "Join Now",
  date: "27,28 &29 Nov 2026",
};
// =====================================================================


// Join bar fixed to the bottom of the screen on phones, after the visitor scrolls a bit.
export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-violet-200 bg-white/95 px-4 pt-3 backdrop-blur transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-violet-900">{content.title}</p>
          <p className="truncate text-xs text-slate-600">{content.date}</p>
        </div>
        <Button size="sm">{content.buttonLabel}</Button>
      </div>
    </div>
  );
}
