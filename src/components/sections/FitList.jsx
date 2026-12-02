import { CheckCircle2, X } from "lucide-react";
import RichLine from "../ui/RichLine";

// One column of the "for you / not for you" box.
// type="for" -> violet header + checks, type="notFor" -> light header + crosses
export default function FitList({ title, items, type }) {
  const isFor = type === "for";
  return (
    <div className={`overflow-hidden rounded-xl shadow-md ${isFor ? "bg-violet-50 ring-1 ring-violet-700" : "bg-white ring-1 ring-violet-300"}`}>
      <h3 className={`px-4 py-3 text-center font-heading text-base font-bold ${isFor ? "bg-violet-800 text-white" : "bg-violet-400 text-white"}`}>
        {title}
      </h3>
      <ul className="space-y-3 p-5">
        {items.map((parts, i) => (
          <li key={i} className={`flex gap-2 text-base ${isFor ? "text-violet-950" : "text-violet-700"}`}>
            {isFor ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
            ) : (
              <X className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
            )}
            <span><RichLine parts={parts} /></span>
          </li>
        ))}
      </ul>
    </div>
  );
}
