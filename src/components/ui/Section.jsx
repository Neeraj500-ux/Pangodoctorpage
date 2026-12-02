import Reveal from "./Reveal";

// Full-width band with a centered content column that fades in on scroll.
// bg    -> Tailwind background classes for the band
// width -> max width of the inner column
export default function Section({ id, bg = "", width = "max-w-5xl", className = "", children }) {
  return (
    <section id={id} className={`scroll-mt-16 px-4 py-12 sm:px-5 sm:py-16 lg:py-20 ${bg}`}>
      <Reveal className={`mx-auto w-full ${width} ${className}`}>{children}</Reveal>
    </section>
  );
}
