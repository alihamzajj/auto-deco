import { Link } from "react-router-dom";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`group inline-flex items-center gap-3 ${className}`}>
      {/* Diamond emblem */}
      <span
        className="relative inline-flex h-9 w-9 items-center justify-center border-2 border-primary transition-all duration-300 group-hover:shadow-gold"
        style={{ transform: "rotate(45deg)" }}
        aria-hidden="true"
      >
        <span
          className="font-display text-sm text-primary"
          style={{ transform: "rotate(-45deg)" }}
        >
          J
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg uppercase tracking-deco text-foreground">
          JJ
        </span>
        <span className="font-display text-[10px] uppercase tracking-deco-wide text-primary">
          Motors
        </span>
      </span>
    </Link>
  );
}
