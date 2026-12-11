import { useRegistrationModal } from "./RegistrationModal";

// Every button on the page goes here. Put your registration / payment link.
const ctaLink = "#register";

// Keyframes + colours live here so this file works on its own.
// (You can also move this CSS into index.css and delete the <style> tag below.)
// To change the button colour later, edit the 4 --cta-* values in ".cta-btn" only.
const styles = `
.cta-btn {
    --cta-base: #2563EB;       /* main colour */
    --cta-dark: #1D4ED8;       /* darker edge of the gradient */
    --cta-bright: #3B82F6;     /* lighter middle of the gradient */
    --cta-rgb: 37, 99, 235;    /* same as --cta-base, as R, G, B (for glow + shadow) */

    position: relative;
    isolation: isolate;
    overflow: hidden;
    box-shadow: 0 10px 24px -8px var(--cta-shadow);
}
.cta-btn:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 3px;
}

/* ---------- Brand colour (primary) ---------- */
.cta-primary {
    --cta-shadow: rgba(var(--cta-rgb), .6);
    --cta-glow: rgba(var(--cta-rgb), .55);
    --cta-shine: rgba(255, 255, 255, .6);
    background-image: linear-gradient(110deg, var(--cta-dark) 0%, var(--cta-base) 25%, var(--cta-bright) 50%, var(--cta-base) 75%, var(--cta-dark) 100%);
    background-size: 200% 100%;
    text-shadow: 0 1px 1px rgba(15, 23, 42, .2);
    animation: cta-flow 6s linear infinite, cta-glow 2.4s ease-out infinite;
}
.cta-primary:hover { filter: brightness(1.08); }

/* ---------- Light (for dark / coloured backgrounds) ---------- */
.cta-light {
    --cta-shadow: rgba(2, 6, 23, .35);
    --cta-glow: rgba(255, 255, 255, .6);
    --cta-shine: rgba(var(--cta-rgb), .22);
    background-color: #fff;
    color: var(--cta-base);
    animation: cta-glow 2.4s ease-out infinite;
}
.cta-light:hover { background-color: #f4f2fe; }

/* ---------- Shine sweep ---------- */
.cta-shine {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 35%;
    pointer-events: none;
    background: linear-gradient(100deg, transparent, var(--cta-shine), transparent);
    transform: translateX(-150%) skewX(-20deg);
    animation: cta-shine 3.2s ease-in-out infinite;
}

@keyframes cta-flow {
    from { background-position: 0% 50%; }
    to   { background-position: 200% 50%; }
}
@keyframes cta-glow {
    0%   { box-shadow: 0 10px 24px -8px var(--cta-shadow), 0 0 0 0 var(--cta-glow); }
    70%, 100% { box-shadow: 0 10px 24px -8px var(--cta-shadow), 0 0 0 16px transparent; }
}
@keyframes cta-shine {
    0%        { transform: translateX(-150%) skewX(-20deg); }
    45%, 100% { transform: translateX(350%) skewX(-20deg); }
}

@media (prefers-reduced-motion: reduce) {
    .cta-btn, .cta-shine { animation: none; }
    .cta-shine { display: none; }
}
`;

const variants = {
  primary: "cta-primary text-white",
  light: "cta-light",
};

// All sizes keep a tap target of at least 44px high for phones.
// md / lg use softer corners on phones so a two-line label still looks tidy.
const sizes = {
  sm: "min-h-[44px] rounded-full px-5 py-2.5 text-sm font-bold",
  md: "min-h-[52px] rounded-2xl px-6 py-3.5 text-base sm:rounded-full sm:px-8 sm:text-lg",
  lg: "min-h-[60px] rounded-2xl px-8 py-4 text-lg sm:rounded-full sm:px-10 sm:text-xl",
};

export default function Button({
  children,
  href = ctaLink,
  variant = "primary",
  size = "md",
  full = false,
  fullOnMobile = true, // md / lg buttons stretch across the screen on phones
  className = "",
  onClick,
  ...props
}) {
  const modal = useRegistrationModal();
  const width = full ? "w-full" : fullOnMobile && size !== "sm" ? "w-full sm:w-auto" : "w-auto";

  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (!e.defaultPrevented && href === ctaLink && modal) {
      e.preventDefault();
      modal.openModal();
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      {...props}
      className={`cta-btn ${variants[variant]} inline-flex max-w-full items-center justify-center text-center font-heading font-semibold leading-snug transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[.98] ${sizes[size]} ${width} ${className}`}
    >
      <style>{styles}</style>
      <span className="cta-shine" aria-hidden="true" />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </a>
  );
}