import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * DecoFrame — gold framed container with corner brackets.
 * Use as architectural wrapper around content.
 */
export const DecoFrame = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn("deco-frame p-6", className)} {...props}>
      {children}
    </div>
  ),
);
DecoFrame.displayName = "DecoFrame";

/**
 * DecoDivider — centered text with horizontal gold lines on each side.
 */
export function DecoDivider({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex justify-center", className)}>
      <span className="deco-divider font-display text-xs uppercase tracking-deco-wide text-primary">
        {children}
      </span>
    </div>
  );
}

/**
 * DecoDiamond — rotated square frame containing an icon (auto counter-rotated).
 */
export function DecoDiamond({
  children,
  size = 56,
  className,
}: {
  children: React.ReactNode;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={cn("deco-diamond shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <span className="text-primary">{children}</span>
    </div>
  );
}

/**
 * DecoSection — page section with vertical generous padding & sunburst option.
 */
export function DecoSection({
  children,
  className,
  sunburst = false,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  sunburst?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn("relative py-24 md:py-32", sunburst && "deco-sunburst", className)}
    >
      {children}
    </section>
  );
}

/**
 * DecoHeading — bold all-caps display heading with optional kicker.
 */
export function DecoHeading({
  kicker,
  title,
  subtitle,
  align = "center",
  className,
}: {
  kicker?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("space-y-5", align === "center" && "text-center", className)}>
      {kicker && (
        <DecoDivider>
          <span>{kicker}</span>
        </DecoDivider>
      )}
      <h2 className="font-display uppercase tracking-deco text-4xl md:text-5xl lg:text-6xl text-foreground text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className={cn("text-muted-foreground max-w-2xl text-base md:text-lg", align === "center" && "mx-auto")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

/**
 * RomanNumeral — display roman numeral in serif gold.
 */
const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
export function RomanNumeral({ n, className }: { n: number; className?: string }) {
  return (
    <span className={cn("font-display text-primary", className)}>
      {ROMAN[n] ?? n}
    </span>
  );
}
