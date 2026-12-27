import LotusMark from "./LotusMark";

/** Hairline rule with a small lotus set into the middle. */
export default function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} role="presentation">
      <span className="h-px flex-1 bg-line" />
      <LotusMark className="h-3.5 w-auto text-celadon" />
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
