import { Logo } from "@/components/Logo";
import { Link } from "react-router-dom";
import { DecoDivider } from "@/components/deco/DecoElements";

export function Footer() {
  return (
    <footer className="border-t border-primary/30 bg-card mt-24">
      <div className="container py-16 grid gap-12 lg:grid-cols-4">
        <div className="lg:col-span-2 space-y-5">
          <Logo />
          <p className="text-muted-foreground max-w-md leading-relaxed">
            A curated marketplace for distinguished motor cars. Founded for collectors,
            enthusiasts, and the merely particular.
          </p>
          <div className="flex gap-3 pt-2">
            {["IG", "TW", "FB", "YT"].map((s) => (
              <a
                key={s}
                href="#"
                className="h-10 w-10 border border-primary/50 flex items-center justify-center font-display text-[10px] tracking-deco text-primary hover:bg-primary hover:text-primary-foreground transition-all"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-display uppercase tracking-deco text-xs text-primary">Marketplace</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary transition-colors">Browse Cars</Link></li>
            <li><Link to="/sell" className="hover:text-primary transition-colors">Sell a Car</Link></li>
            <li><Link to="/favorites" className="hover:text-primary transition-colors">Favorites</Link></li>
            <li><Link to="/listings" className="hover:text-primary transition-colors">My Listings</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-display uppercase tracking-deco text-xs text-primary">Maison</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Concierge</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Press</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary/20">
        <div className="container py-6">
          <DecoDivider>Est. MMXXIV</DecoDivider>
          <p className="text-center text-xs text-muted-foreground mt-4 uppercase tracking-deco">
            © JJ Motors — All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
