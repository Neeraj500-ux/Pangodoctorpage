// Heartbeat line used as a doctor-themed divider between sections.
export default function EcgDivider({ bg = "bg-violet-50" }) {
  return (
    <div className={`${bg} px-4 py-0`} aria-hidden="true">
      <svg viewBox="0 0 800 60" className="mx-auto h-8 w-full max-w-3xl sm:h-10" fill="none" preserveAspectRatio="none">
        <path
          d="M0 30h280l14-6 12 6h20l12 22 18-46 16 40 10-16h40l12-6 14 6h362"
          stroke="#8b5cf6"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
