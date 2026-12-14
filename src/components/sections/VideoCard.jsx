import { useRef, useState } from "react";
import { VolumeX, Volume2 } from "lucide-react";

// One testimonial card. Empty sources remain a neutral placeholder until a video is added.
export default function VideoCard({ video, soundLabel, className = "" }) {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);

  const toggleSound = () => {
    if (ref.current) ref.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <div className={`relative overflow-hidden rounded-xl bg-white p-1.5 shadow-md shadow-violet-900/20 ring-1 ring-violet-200 ${className}`}>
      {video ? (
        <video ref={ref} src={video} autoPlay loop muted playsInline className="aspect-[9/16] w-full rounded-lg object-cover" />
      ) : (
        <div className="aspect-[9/16] w-full rounded-lg bg-violet-100" aria-label="Video placeholder" />
      )}
      {video && (
        <button
          type="button"
          onClick={toggleSound}
          className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white"
        >
          {muted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
          {soundLabel}
        </button>
      )}
    </div>
  );
}
