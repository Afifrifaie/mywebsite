import Image from "next/image";
import { Info } from "lucide-react";
import type { Compare } from "@/data/projects";

// Labelled side-by-side, not a drag slider: the two designs don't share
// framing, so a slider would misalign. Stacks on mobile, side by side at sm+.
export default function BeforeAfter({ compare }: { compare: Compare }) {
  return (
    <section className="mt-12">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Panel label="Before" tone="before" image={compare.before} />
        <Panel label="After" tone="after" image={compare.after} />
      </div>

      {compare.note && (
        <p className="mt-4 flex items-start gap-3 rounded-xl border border-border border-l-[3px] border-l-accent bg-surface p-4 text-sm leading-relaxed text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2} />
          {compare.note}
        </p>
      )}
    </section>
  );
}

function Panel({
  label,
  tone,
  image,
}: {
  label: string;
  tone: "before" | "after";
  image: Compare["before"];
}) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-surface">
      <figcaption className="flex items-center gap-2 border-b border-border px-4 py-2.5 text-sm font-medium">
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
            tone === "before"
              ? "bg-[#f0ded9] text-[#96432f]"
              : "bg-accent-50 text-accent"
          }`}
        >
          {label}
        </span>
        {image.caption && <span className="text-muted">{image.caption}</span>}
      </figcaption>
      <Image
        src={image.src}
        alt={image.caption ?? label}
        width={image.width}
        height={image.height}
        sizes="(max-width: 640px) 100vw, 440px"
        className="h-auto w-full"
      />
    </figure>
  );
}
