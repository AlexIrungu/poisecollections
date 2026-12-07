import type { CSSProperties } from "react";
import { laceManePaths } from "@/lib/laceMane";

// First-visit page loader: the lace-mane lion draws itself, fills, the name rises, then the overlay fades.
// Pure CSS (works in the static export). Skipped after the first page of a session (html.no-intro, set in
// layout.tsx) and for prefers-reduced-motion. Styles: .intro* in globals.css.
export default function IntroReveal() {
  return (
    <div className="intro" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="intro-lion">
        {laceManePaths.map((d, i) => (
          <path key={i} d={d} pathLength={1} style={{ "--i": i } as CSSProperties} />
        ))}
      </svg>
      <p className="intro-name">
        <span className="font-serif text-4xl font-semibold">Poise</span>
        <span className="mt-2 block text-xs tracking-[0.5em]">COLLECTIONS</span>
      </p>
    </div>
  );
}
