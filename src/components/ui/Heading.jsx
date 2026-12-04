// Renders a heading from an array of parts: [{ text: "Hello ", tone: "brand" }]
// tone: "plain" (default) | "brand" | "accent"
const tones = {
  light: { plain: "text-slate-900", brand: "text-violet-600", accent: "text-violet-700" },
  dark: { plain: "text-white", brand: "text-violet-200", accent: "text-violet-300" },
};

export default function Heading({ parts, as: Tag = "h2", dark = false, className = "" }) {
  const palette = dark ? tones.dark : tones.light;
  return (
    <Tag className={`font-heading font-bold leading-tight ${className}`}>
      {parts.map((part, i) => (
        <span key={i} className={`${palette[part.tone || "plain"]} ${part.className || ""}`}>
          {part.text}
        </span>
      ))}
    </Tag>
  );
}
