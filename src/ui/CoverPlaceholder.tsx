import { KIND_LABEL, type Project } from "../lib/supabase";

/** The one stand-in for a project with no cover, used everywhere a cover would
 *  sit. Deliberately generic: unreleased apps (TestFlight, pre-launch, NDA) get
 *  no screenshot until they are live, so this shows the name and kind only.
 *  Same 8/5 frame as the real 1280x800 captures, so a grid of mixed covers and
 *  placeholders stays even. Sizes from its own width (container units), so the
 *  same component works in a 440px preview and a 1600px case-study figure. */
export function CoverPlaceholder({
  project,
  className = "",
}: {
  project: Pick<Project, "title" | "kind">;
  className?: string;
}) {
  const kind = project.kind ? KIND_LABEL[project.kind] : null;
  return (
    <div
      role="img"
      aria-label={`${project.title}${kind ? `, ${kind}` : ""}`}
      className={`cover-placeholder @container relative grid aspect-[8/5] w-full place-items-center overflow-hidden ${className}`}
    >
      <div className="flex flex-col items-center gap-[1.6cqw] px-[6cqw] text-center">
        <span className="font-head text-[clamp(14px,6.5cqw,72px)] font-medium leading-none tracking-tight text-bone/90">
          {project.title}
        </span>
        {kind && (
          <span className="font-code text-[clamp(9px,1.6cqw,15px)] uppercase tracking-[0.22em] text-ghost">
            {kind}
          </span>
        )}
      </div>
    </div>
  );
}
