import type { Project } from "@/data/site";

const days = [1, 3, 7, 14, 30];
const rates = [
  { label: "Before", value: 71 },
  { label: "After", value: 96 },
];

export function ProjectVisual({ type }: { type: NonNullable<Project["visual"]> }) {
  if (type === "intervals") {
    return (
      <figure className="rounded-md bg-tint p-6">
        <figcaption className="text-sm font-medium">Days until each revision</figcaption>
        <div className="relative mx-3 mt-8 h-12" role="img" aria-label="Revisions on days 1, 3, 7, 14 and 30">
          <div className="absolute inset-x-0 top-1.5 h-px bg-accent/40" />
          {days.map((day) => (
            <div
              key={day}
              className="absolute flex -translate-x-1/2 flex-col items-center gap-3"
              style={{ left: `${(day / 30) * 100}%` }}
            >
              <span className="size-3 rounded-full bg-accent" />
              <span className="font-mono text-xs">{day}</span>
            </div>
          ))}
        </div>
      </figure>
    );
  }

  if (type === "hitRate") {
    return (
      <figure className="rounded-md bg-tint p-6">
        <figcaption className="text-sm font-medium">Retrieval hit rate@5</figcaption>
        <div className="mt-6 space-y-4">
          {rates.map((rate) => (
            <div key={rate.label}>
              <div className="flex justify-between text-sm">
                <span>{rate.label}</span>
                <span className="font-mono">{rate.value}%</span>
              </div>
              <div className="mt-2 h-2 bg-card">
                <div
                  className={`h-full ${rate.label === "After" ? "bg-accent" : "bg-accent/40"}`}
                  style={{ width: `${rate.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs text-muted">Measured on a 24-question benchmark.</p>
      </figure>
    );
  }

  return (
    <figure className="rounded-md bg-tint p-6">
      <svg viewBox="0 0 400 100" role="img" aria-label="One highlighted dot among 400" className="w-full">
        <defs>
          <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="1.6" fill="#3f6284" opacity="0.3" />
          </pattern>
        </defs>
        <rect width="400" height="100" fill="url(#dots)" />
        <circle cx="275" cy="45" r="4.5" fill="#1b1c1e" />
      </svg>
      <figcaption className="mt-4 text-xs text-muted">
        Fraud was roughly 1 in 400 transactions.
      </figcaption>
    </figure>
  );
}