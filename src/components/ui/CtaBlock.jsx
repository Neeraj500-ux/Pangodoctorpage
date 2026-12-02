import Button from "./Button";

// Button with optional text underneath. Used between sections.
export default function CtaBlock({ label, note, smallNote, variant = "primary", size = "md", dark = false, className = "mt-10" }) {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <Button variant={variant} size={size}>{label}</Button>
      {note && <p className={`mt-4 max-w-lg text-base sm:text-lg ${dark ? "text-violet-100" : "text-slate-800"}`}>{note}</p>}
      {smallNote && <p className={`mt-2 text-xs sm:text-sm ${dark ? "text-violet-200" : "text-slate-600"}`}>{smallNote}</p>}
    </div>
  );
}
