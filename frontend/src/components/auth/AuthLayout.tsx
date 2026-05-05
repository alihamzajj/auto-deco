import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { DecoDivider } from "@/components/deco/DecoElements";

export function AuthLayout({
  title, kicker, subtitle, children, footer,
}: {
  title: string;
  kicker: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* Sunburst background */}
      <div className="absolute inset-0 deco-sunburst pointer-events-none" />
      {/* Top bar */}
      <header className="relative container flex items-center justify-between py-6 border-b border-primary/20">
        <Logo />
        <Link to="/" className="font-display text-xs uppercase tracking-deco text-muted-foreground hover:text-primary transition-colors">
          ← Back to Marketplace
        </Link>
      </header>

      <main className="relative flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          {/* Double frame card */}
          <div className="border-2 border-primary p-3">
            <span aria-hidden className="absolute" />
            <div className="border border-primary/40 bg-card p-10 space-y-8 relative">
              <span aria-hidden className="absolute -top-1 -left-1 h-4 w-4 border-t-2 border-l-2 border-primary" />
              <span aria-hidden className="absolute -bottom-1 -right-1 h-4 w-4 border-b-2 border-r-2 border-primary" />

              <div className="text-center space-y-3">
                <DecoDivider>{kicker}</DecoDivider>
                <h1 className="font-display uppercase tracking-deco text-3xl text-foreground">{title}</h1>
                {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
              </div>

              {children}
            </div>
          </div>

          {footer && <div className="mt-8 text-center text-sm text-muted-foreground">{footer}</div>}
        </div>
      </main>
    </div>
  );
}

// Shared input
export function AuthInput({
  label, type = "text", value, onChange, placeholder, error, rightAdornment,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
  rightAdornment?: React.ReactNode;
}) {
  return (
    <div>
      <label className="block font-display text-[10px] uppercase tracking-deco text-primary mb-2">{label}</label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full h-12 px-3 pr-10 bg-transparent border-b-2 border-primary/60 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:shadow-[0_4px_10px_rgba(212,175,55,0.2)] transition-all"
        />
        {rightAdornment && (
          <div className="absolute right-2 top-1/2 -translate-y-1/2">{rightAdornment}</div>
        )}
      </div>
      {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
    </div>
  );
}
