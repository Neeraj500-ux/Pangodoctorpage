import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import Heading from "../ui/Heading";
import Button from "../ui/Button";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  eyebrow: "THIS IS THE EASIEST DECISION YOU’LL MAKE TODAY",
  heading: [
    { text: "Register Today And " },
    { text: "Get Bonuses Worth ₹10,000/- Absolutely Free", tone: "accent" },
  ],
  subheading: "I’ve spent years and lakhs of rupees learning what actually works. Now, I’m sharing that knowledge with you for FREE",
  bundleImage: { src: "/images/bundle.svg", alt: "Free bonus bundle worth ₹10,000" },
  buttonLabel: "Yes — I Want To Join The Challenge",
  cardNote: "Start your challenge today. Take the first step toward feeling clearer, more confident, and ready to take action.",
  cardSmallNote: "Limited spots available, if applicable.",
  riskEyebrow: "Your Investment Is 100% Risk-Free",
  riskHeading: "Because you shouldn’t have to “hope” this works, you should know it will.",
};
// =====================================================================


export default function FinalOffer() {
  return (
    <Section id="register" bg="bg-violet-50" width="max-w-3xl">
      <Eyebrow>{content.eyebrow}</Eyebrow>
      <Heading parts={content.heading} className="mx-auto max-w-lg text-center text-3xl sm:text-4xl" />
      <p className="mx-auto mt-3 max-w-md text-center text-base text-slate-800">{content.subheading}</p>

      <div className="mt-10 rounded-lg bg-gradient-to-b from-violet-600 to-violet-950 px-6 pb-8 pt-10 text-center">
        <img src={content.bundleImage.src} alt={content.bundleImage.alt} className="mx-auto w-full max-w-md rounded-lg" />
        <div className="mx-auto mt-6 max-w-md">
          <Button variant="light" full>{content.buttonLabel}</Button>
        </div>
        <p className="mx-auto mt-4 max-w-md text-base text-violet-100">{content.cardNote}</p>
        <p className="mt-3 text-xs text-violet-200">{content.cardSmallNote}</p>
      </div>

      <div className="mt-8 text-center">
        <p className="text-base text-violet-500">{content.riskEyebrow}</p>
        <h3 className="mx-auto mt-2 max-w-md font-heading text-3xl font-bold text-violet-800">{content.riskHeading}</h3>
      </div>
    </Section>
  );
}
