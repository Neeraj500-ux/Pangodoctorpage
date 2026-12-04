import { useEffect, useState } from "react";
import Button from "../ui/Button";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// Bottom bar shown on phones only.
const content = {
  buttonLabel: "Join Now",
  originalPrice: "₹299",
  offerText: "Only At ₹97",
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
      <Button size="md" full className="!min-h-[48px] !rounded-full !px-4 !py-2.5 !text-[17px] !font-bold">
        <span>
          {content.buttonLabel}{" "}
          <s className="mx-1 text-[15px] font-medium opacity-80">{content.originalPrice}</s>{" "}
          {content.offerText}
        </span>
      </Button>
    </div>
  );
}
