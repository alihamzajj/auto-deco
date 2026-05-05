import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { DecoDivider, RomanNumeral } from "@/components/deco/DecoElements";

const NotFound = () => {
  const location = useLocation();
  useEffect(() => {
    console.error("404 Error: route not found:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="container py-6 border-b border-primary/20">
        <Logo />
      </header>
      <main className="flex-1 flex items-center justify-center px-6 deco-sunburst">
        <div className="text-center max-w-lg space-y-6">
          <div className="font-display text-7xl text-primary tracking-deco">
            <RomanNumeral n={4} />0<RomanNumeral n={4} />
          </div>
          <DecoDivider>Lost in the Hall</DecoDivider>
          <h1 className="font-display uppercase tracking-deco text-3xl">Page not found</h1>
          <p className="text-muted-foreground">
            The lot you're looking for has either been claimed or never existed in our registry.
          </p>
          <Button variant="default" size="lg" asChild>
            <Link to="/">Return to Marketplace</Link>
          </Button>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
