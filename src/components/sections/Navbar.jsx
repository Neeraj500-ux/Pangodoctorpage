import { useState } from "react";
import { Menu, Stethoscope, X } from "lucide-react";
import Button from "../ui/Button";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  brand: "Pango",
  buttonLabel: "JOIN NOW!",
  // href must match a section id (discover, doctors, inside, bonuses, faq)
  links: [
    { label: "What you'll learn", href: "#discover" },
    { label: "Doctors say", href: "#doctors" },
    { label: "What you get", href: "#inside" },
    { label: "FAQ", href: "#faq" },
  ],
};
// =====================================================================


export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-violet-950/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-5">
        <a href="#top" className="flex items-center gap-2 font-heading text-2xl font-extrabold italic text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600">
            <Stethoscope className="h-5 w-5" />
          </span>
          {content.brand}
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {content.links.map((link) => (
            <a key={link.href} href={link.href} className="text-base font-medium text-violet-100 hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button size="sm" variant="light">{content.buttonLabel}</Button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white md:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 px-4 pb-4 md:hidden" aria-label="Mobile">
          {content.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/10 py-3.5 text-lg font-medium text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
