import Section from "../ui/Section";
import CtaBlock from "../ui/CtaBlock";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  buttonLabel: "Yes-I Want These Results in Just 3 Days",
  note: "Join now. If you don’t see progress by Day 3, you don’t pay, simple as that.",
};
// =====================================================================


export default function CtaStrip() {
  return (
    <Section bg="bg-violet-50" className="-mt-6">
      <CtaBlock label={content.buttonLabel} note={content.note} />
    </Section>
  );
}
