import { Stethoscope } from "lucide-react";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  brand: "Pango",
  text: "@2025",
  privacyLink: "#",
  privacyLabel: "PRIVACY POLICY",
};
// =====================================================================


export default function Footer() {
  return (
    <footer className="bg-violet-950 px-4 pb-28 pt-10 text-center text-white md:pb-10">
      <p className="flex items-center justify-center gap-2 font-heading text-2xl font-extrabold italic">
        <Stethoscope className="h-6 w-6 text-violet-300" /> {content.brand}
      </p>
      <p className="mt-3 text-sm sm:text-base">
        {content.text} | <a href={content.privacyLink} className="underline-offset-2 hover:underline">{content.privacyLabel}</a>
      </p>
    </footer>
  );
}
