// Small line of text shown above a heading.
export default function Eyebrow({ children, dark = false, className = "" }) {
  return (
    <p className={`mb-3 text-center text-sm font-semibold sm:text-base ${dark ? "text-violet-200" : "text-violet-600"} ${className}`}>
      {children}
    </p>
  );
}
