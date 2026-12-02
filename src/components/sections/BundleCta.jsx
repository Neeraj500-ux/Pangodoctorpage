import Section from "../ui/Section";
import CtaBlock from "../ui/CtaBlock";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  image: { src: "/images/bundle.svg", alt: "Free bonus bundle worth ₹10,000" },
  buttonLabel: "Yes — I Want These Results in Just 3 Days",
  note: "Start your challenge today. Take the first step toward feeling clearer, more confident, and ready to take action.",
  smallNote: "No hidden fees. No credit card required.",
};
// =====================================================================


export default function BundleCta() {
  return (
    <Section bg="bg-violet-50" width="max-w-xl" className="pt-0 text-center">
      <img src={content.image.src} alt={content.image.alt} className="mx-auto w-full max-w-sm rounded-lg" />
      <CtaBlock label={content.buttonLabel} note={content.note} smallNote={content.smallNote} />
    </Section>
  );
}
