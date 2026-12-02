import Section from "../ui/Section";

// =====================================================================
// CONTENT - edit the text, links and image paths for this section here
// =====================================================================
const content = {
  heading: "Why You Should Trust Me To Lead This Challenge",
  nameIntro: "My name is ",
  name: "Azhar Ali Sayed.",
  experience: "For over 20 years I’ve worked with thousands of patients and healthcare professionals.",
  missionTitle: "My mission is simple:",
  mission: [
    { text: "Helping doctors build ethical, HyperScalable practices", bold: true },
    { text: " that protect both their reputation and their future." },
  ],
  image: { src: "/images/founder.svg", alt: "Azhar Ali Sayed" },
};
// =====================================================================


export default function Trust() {
  return (
    <Section bg="bg-violet-50" width="max-w-4xl">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="mx-auto h-64 w-64 overflow-hidden rounded-full bg-violet-400 sm:h-72 sm:w-72">
          <img src={content.image.src} alt={content.image.alt} className="h-full w-full object-cover" />
        </div>

        <div className="text-base text-slate-800">
          <h2 className="font-heading text-3xl font-bold text-violet-600">{content.heading}</h2>
          <p className="mt-4">{content.nameIntro}<strong>{content.name}</strong></p>
          <p className="mt-4">{content.experience}</p>
          <p className="mt-4 font-bold">{content.missionTitle}</p>
          <p className="mt-4">
            {content.mission.map((part, i) => (part.bold ? <strong key={i}>{part.text}</strong> : <span key={i}>{part.text}</span>))}
          </p>
        </div>
      </div>
    </Section>
  );
}
