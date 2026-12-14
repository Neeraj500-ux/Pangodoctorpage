import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Section from "../ui/Section";
import Eyebrow from "../ui/Eyebrow";
import VideoCard from "./VideoCard";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
// Add a video file to /public/videos and put its path in `video`.
// Empty entries stay as clean video placeholders until you add a source.
const content = {
  eyebrow: "Still Not Sure?",
  heading: "Don’t Take Our Word For It. Hear It From Doctors Like You.",
  subheading: "Real Doctors Share Their Experience In Their Own Words.",
  enableSoundLabel: "Enable sound",
  videos: [
    { id: "testimonial-1", video: "" },
    { id: "testimonial-2", video: "" },
    { id: "testimonial-3", video: "" },
    { id: "testimonial-4", video: "" },
  ],
};
// =====================================================================


export default function Testimonials() {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index) => {
    const carousel = carouselRef.current;
    const card = carousel?.children[index];
    if (!carousel || !card) return;

    const offset = card.offsetLeft - (carousel.clientWidth - card.clientWidth) / 2;
    carousel.scrollTo({ left: offset, behavior: "smooth" });
    setActiveIndex(index);
  };

  const updateActiveCard = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const carouselCenter = carousel.scrollLeft + carousel.clientWidth / 2;
    const nearestIndex = [...carousel.children].reduce((closest, card, index) => {
      const closestDistance = Math.abs(carousel.children[closest].offsetLeft + carousel.children[closest].offsetWidth / 2 - carouselCenter);
      const cardDistance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - carouselCenter);
      return cardDistance < closestDistance ? index : closest;
    }, 0);
    setActiveIndex(nearestIndex);
  };

  return (
    <Section id="doctors" bg="bg-violet-50">
      <Eyebrow>{content.eyebrow}</Eyebrow>
      <h2 className="mx-auto max-w-2xl text-center font-heading text-3xl font-bold text-violet-600 sm:text-4xl md:text-5xl">{content.heading}</h2>
      <p className="mt-3 text-center text-base text-slate-800 sm:text-lg">{content.subheading}</p>

      {/* On phones this is a swipeable carousel; tablets and up show the full grid. */}
      <div className="relative mt-8">
        <div
          ref={carouselRef}
          onScroll={updateActiveCard}
          className="stagger -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-4 touch-pan-x [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0"
        >
          {content.videos.map((v) => (
            <VideoCard key={v.id} {...v} soundLabel={content.enableSoundLabel} className="w-[82%] max-w-[22rem] shrink-0 snap-center sm:w-[45%] md:w-auto md:max-w-none" />
          ))}
        </div>

        <div className="mt-1 flex items-center justify-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => scrollToCard(Math.max(activeIndex - 1, 0))}
            disabled={activeIndex === 0}
            aria-label="Show previous video"
            className="grid h-10 w-10 place-items-center rounded-full border border-violet-200 bg-white text-violet-700 shadow-sm transition hover:bg-violet-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2" aria-label={`Video ${activeIndex + 1} of ${content.videos.length}`}>
            {content.videos.map((video, index) => (
              <button
                key={video.id}
                type="button"
                onClick={() => scrollToCard(index)}
                aria-label={`Show video ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all ${index === activeIndex ? "w-6 bg-violet-600" : "w-2.5 bg-violet-200"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => scrollToCard(Math.min(activeIndex + 1, content.videos.length - 1))}
            disabled={activeIndex === content.videos.length - 1}
            aria-label="Show next video"
            className="grid h-10 w-10 place-items-center rounded-full border border-violet-200 bg-white text-violet-700 shadow-sm transition hover:bg-violet-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </Section>
  );
}
