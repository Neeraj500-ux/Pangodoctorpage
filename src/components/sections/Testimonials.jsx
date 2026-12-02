import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import VideoCard from "./VideoCard";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// Add a video file to /public/videos and put its path in `video`.
// While `video` is empty, the poster image is shown instead.
const content = {
  eyebrow: "Still Not Sure?",
  heading: "Don’t Take Our Word For It. Hear It From Doctors Like You.",
  subheading: "Real Doctors Share Their Experience In Their Own Words.",
  enableSoundLabel: "Enable sound",
  videos: [
    { video: "", poster: "/images/testimonial-1.svg", alt: "Doctor testimonial 1" },
    { video: "", poster: "/images/testimonial-2.svg", alt: "Doctor testimonial 2" },
    { video: "", poster: "/images/testimonial-3.svg", alt: "Doctor testimonial 3" },
    { video: "", poster: "/images/testimonial-4.svg", alt: "Doctor testimonial 4" },
  ],
};
// =====================================================================


export default function Testimonials() {
  return (
    <Section id="doctors" bg="bg-violet-50">
      <Eyebrow>{content.eyebrow}</Eyebrow>
      <h2 className="mx-auto max-w-2xl text-center font-heading text-3xl font-bold text-violet-600 sm:text-4xl md:text-5xl">{content.heading}</h2>
      <p className="mt-3 text-center text-base text-slate-800 sm:text-lg">{content.subheading}</p>

      {/* Phones: swipe sideways. Tablets and up: 4 columns. */}
      <div className="stagger -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
        {content.videos.map((v) => (
          <VideoCard key={v.poster} {...v} soundLabel={content.enableSoundLabel} className="w-[68%] shrink-0 snap-center sm:w-[45%] md:w-auto" />
        ))}
      </div>
    </Section>
  );
}
