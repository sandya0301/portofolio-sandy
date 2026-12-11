import { cn } from "@/lib/utils";

interface SectionLabelProps {
  label: string;
  className?: string;
}

export function SectionLabel({ label, className }: SectionLabelProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.08em] uppercase text-muted",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-[2px] bg-primary shrink-0"
      />
      <span>{label}</span>
    </div>
  );
}
