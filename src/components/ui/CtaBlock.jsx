import Button from "./Button";

// Button with optional text underneath. Used between sections.
export default function CtaBlock({ label, note, smallNote, variant = "primary", size = "md", className = "mt-10" }) {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <Button variant={variant} size={size}>{label}</Button>
      {note && <p className="mt-4 max-w-lg text-base text-slate-800 sm:text-lg">{note}</p>}
      {smallNote && <p className="mt-2 text-xs text-slate-600 sm:text-sm">{smallNote}</p>}
    </div>
  );
}
