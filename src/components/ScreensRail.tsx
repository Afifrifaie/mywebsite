import Image from "next/image";
import { ChevronRight } from "lucide-react";
import type { CaseStudyImage } from "@/data/projects";

// Play-Store-style horizontal rail. Native scroll, so it swipes on touch,
// scrolls on a trackpad, and tabs with a keyboard. Nothing auto-advances.
export default function ScreensRail({ screens }: { screens: CaseStudyImage[] }) {
  return (
    <section className="mt-16">
      <div
        tabIndex={0}
        aria-label="App screens, scroll sideways to see more"
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {screens.map((shot) => (
          <figure
            key={shot.src}
            className="w-[200px] shrink-0 snap-start sm:w-[220px]"
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-surface-2">
              <Image
                src={shot.src}
                alt={shot.caption ?? "App screen"}
                width={shot.width}
                height={shot.height}
                sizes="220px"
                className="h-auto w-full"
              />
            </div>
            {shot.caption && (
              <figcaption className="mt-2 px-1 text-center text-xs leading-snug text-muted">
                {shot.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
        <ChevronRight className="h-3.5 w-3.5" />
        Swipe or scroll sideways to see every screen.
      </p>
    </section>
  );
}
