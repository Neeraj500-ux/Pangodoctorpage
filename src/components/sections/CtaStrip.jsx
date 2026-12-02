import Reveal from "../ui/Reveal";
import CtaBlock from "../ui/CtaBlock";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  buttonLabel: "Yes-I Want These Results in Just 3 Days",
  note: "Join Now. If You Don’t See Progress By Day 3, You Don’t Pay, Simple As That.",
};
// =====================================================================


export default function CtaStrip() {
  return (
    <section className="scroll-mt-16 bg-violet-50 px-4 pb-8 pt-2 sm:px-5 sm:pb-12 sm:pt-3">
      <Reveal className="mx-auto w-full max-w-5xl">
        <CtaBlock label={content.buttonLabel} note={content.note} className="mt-0" />
      </Reveal>
    </section>
  );
}
