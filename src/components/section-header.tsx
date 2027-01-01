export function SectionHeader({
  index,
  label,
  timecode,
  right,
}: {
  index: string;
  label: string;
  timecode?: string;
  right?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line pb-4 text-[11px] uppercase tracking-[0.08em] text-cream/50">
      <span>
        ({index}) — {label}
      </span>
      <span>{right ?? timecode}</span>
    </div>
  );
}
