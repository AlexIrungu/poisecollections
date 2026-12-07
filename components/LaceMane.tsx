import { laceManePaths } from "@/lib/laceMane";

export default function LaceMane({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" className={className}>
      {laceManePaths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
