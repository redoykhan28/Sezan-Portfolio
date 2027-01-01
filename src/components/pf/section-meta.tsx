import { cn } from "@/lib/utils";

export function SectionMeta({
  label,
  right,
  className,
}: {
  label: string;
  right?: string;
  className?: string;
}) {
  return (
    <div className={cn("pf-meta", className)}>
      <div className="pf-meta-side left">
        <span className="pf-meta-tick" aria-hidden="true" />
        <p className="pf-meta-label">{label}</p>
      </div>
      <span className="pf-meta-plus" aria-hidden="true">
        +
      </span>
      <div className="pf-meta-side right">
        <span className="pf-meta-tick" aria-hidden="true" />
        {right ? (
          <p className="pf-meta-right">{right}</p>
        ) : (
          <span className="pf-meta-right" />
        )}
      </div>
    </div>
  );
}
