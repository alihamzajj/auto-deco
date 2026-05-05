import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { CarCard } from "@/components/CarCard";
import { formatPrice, type Car } from "@/lib/car";
import { DecoDivider, DecoHeading, DecoSection, RomanNumeral } from "@/components/deco/DecoElements";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter, SlidersHorizontal, Search, X } from "lucide-react";
import heroImg from "@/assets/car-hero-1.jpg";
import { Helmet } from "@/components/Helmet";
import { getCars } from "@/lib/api";
import { toast } from "sonner";

type SortKey = "latest" | "price-asc" | "price-desc" | "popular";

const Index = () => {
  const [params, setParams] = useSearchParams();
  const initialQ = params.get("q") || "";

  const [query, setQuery] = useState(initialQ);
  const [price, setPrice] = useState<[number, number]>([0, 300000]);
  const [model, setModel] = useState<string>("all");
  const [color, setColor] = useState<string>("all");
  const [location, setLocation] = useState<string>("all");
  const [sort, setSort] = useState<SortKey>("latest");
  const [showFilters, setShowFilters] = useState(false);
  const [cars, setCars] = useState<Car[]>([]);
  const [models, setModels] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [locations, setLocations] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => setQuery(initialQ), [initialQ]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    getCars({
      q: query,
      minPrice: price[0],
      maxPrice: price[1],
      model,
      color,
      location,
      sort,
      status: "active",
    })
      .then((res) => {
        if (cancelled) return;
        setCars(res.items);
        setModels(res.filters.models);
        setColors(res.filters.colors);
        setLocations(res.filters.locations);
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setError(err.message);
        toast.error("Could not load cars from backend");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [query, price, model, color, location, sort]);

  const filtered = useMemo(() => {
    return cars;
  }, [cars]);

  const reset = () => {
    setQuery("");
    setPrice([0, 300000]);
    setModel("all");
    setColor("all");
    setLocation("all");
    setSort("latest");
    setParams({});
  };

  return (
    <AppShell>
      <Helmet
        title="JJ Motors — Distinguished Cars Marketplace"
        description="A curated marketplace of distinguished motor cars. Buy, sell, and discover collector-grade automobiles."
      />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-primary/30">
        <div className="absolute inset-0 deco-sunburst pointer-events-none" />
        <div className="container relative grid lg:grid-cols-12 gap-12 py-20 lg:py-28 items-center">
          <div className="lg:col-span-6 space-y-8 animate-fade-up">
            <DecoDivider>Est. MMXXIV · Members Only</DecoDivider>
            <h1 className="font-display uppercase tracking-deco text-5xl md:text-6xl lg:text-7xl text-foreground text-balance leading-[1.05]">
              Motorcars of <span className="deco-text-gradient">Distinction</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
              A members' marketplace for collectors, connoisseurs, and the merely particular.
              Every listing curated. Every seller verified.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button variant="default" size="lg" onClick={() => document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" })}>
                Buy Motorcar
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="/sell">Sell Motorcar</a>
              </Button>
            </div>

            {/* Stats */}
            <dl className="grid grid-cols-3 gap-6 pt-10 border-t border-primary/30">
              {[
                { n: 1247, l: "Curated Cars" },
                { n: 38, l: "Countries" },
                { n: 12, l: "Years Trusted" },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="font-display text-3xl text-primary">{s.n}</dt>
                  <dd className="font-display text-[10px] uppercase tracking-deco text-muted-foreground mt-1">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6 relative">
            {/* Double frame around hero image */}
            <div className="relative border-2 border-primary p-3">
              <div className="absolute -top-3 -left-3 h-6 w-6 border-t-2 border-l-2 border-primary" />
              <div className="absolute -bottom-3 -right-3 h-6 w-6 border-b-2 border-r-2 border-primary" />
              <div className="border border-primary/40">
                <img
                  src={heroImg}
                  alt="A luxurious vintage motor car displayed in an art deco hall"
                  width={1536}
                  height={1024}
                  className="w-full aspect-[3/2] object-cover"
                />
              </div>
            </div>
            {/* Floating featured tag */}
            <div className="absolute -bottom-6 -left-6 bg-background border-2 border-primary px-6 py-4 shadow-gold hidden md:block">
              <p className="font-display text-[10px] uppercase tracking-deco text-muted-foreground">Featured Lot</p>
              <p className="font-display text-xl text-primary mt-1">Phantom Mark VIII</p>
              <p className="text-xs text-foreground mt-1">$184,500</p>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER + COLLECTION */}
      <DecoSection id="collection" className="py-16">
        <div className="container space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <DecoDivider>The Collection</DecoDivider>
              <h2 className="mt-4 font-display uppercase tracking-deco text-4xl md:text-5xl">
                {filtered.length} Lots Available
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="hairline"
                size="default"
                onClick={() => setShowFilters((v) => !v)}
              >
                <SlidersHorizontal className="h-4 w-4 mr-1" />
                {showFilters ? "Hide Filters" : "Filters"}
              </Button>

              <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
                <SelectTrigger className="w-[200px] h-12 rounded-none bg-transparent border-2 border-primary/60 font-display text-xs uppercase tracking-deco text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-none bg-card border-primary/40">
                  <SelectItem value="latest" className="rounded-none uppercase tracking-deco text-xs">Latest Listings</SelectItem>
                  <SelectItem value="popular" className="rounded-none uppercase tracking-deco text-xs">Most Popular</SelectItem>
                  <SelectItem value="price-asc" className="rounded-none uppercase tracking-deco text-xs">Price: Low → High</SelectItem>
                  <SelectItem value="price-desc" className="rounded-none uppercase tracking-deco text-xs">Price: High → Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Filters panel */}
          {showFilters && (
            <div className="deco-frame p-8 grid lg:grid-cols-12 gap-8 bg-card animate-fade-up">
              {/* Search inside filters */}
              <div className="lg:col-span-12 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder='Try "Phantom 2024" or "Roadster Cream"…'
                  className="w-full h-12 pl-10 pr-4 bg-transparent border-b-2 border-primary/60 text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div className="lg:col-span-4 space-y-3">
                <FilterLabel>Price Range</FilterLabel>
                <Slider
                  value={price}
                  onValueChange={(v) => setPrice([v[0], v[1]] as [number, number])}
                  min={0}
                  max={300000}
                  step={5000}
                  className="[&_[role=slider]]:rounded-none [&_[role=slider]]:border-primary [&_[role=slider]]:bg-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground font-display tracking-deco uppercase">
                  <span>{formatPrice(price[0])}</span>
                  <span>{formatPrice(price[1])}</span>
                </div>
              </div>

              <FilterSelect className="lg:col-span-3" label="Model" value={model} onChange={setModel} options={models} />
              <FilterSelect className="lg:col-span-2" label="Color" value={color} onChange={setColor} options={colors} />
              <FilterSelect className="lg:col-span-3" label="Location" value={location} onChange={setLocation} options={locations} />

              <div className="lg:col-span-12 flex justify-end pt-2 border-t border-primary/20">
                <Button variant="ghost" onClick={reset}>
                  <X className="h-4 w-4 mr-1" /> Reset filters
                </Button>
              </div>
            </div>
          )}

          {/* Grid */}
          {loading ? (
            <div className="deco-frame p-12 text-center bg-card">Loading collection…</div>
          ) : error ? (
            <div className="deco-frame p-12 text-center bg-card">
              <p className="text-destructive">{error}</p>
            </div>
          ) : filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((c) => <CarCard key={c.id} car={c} />)}
            </div>
          ) : (
            <EmptyState onReset={reset} />
          )}
        </div>
      </DecoSection>

      {/* HOW IT WORKS */}
      <DecoSection sunburst className="border-t border-primary/30">
        <div className="container space-y-16">
          <DecoHeading
            kicker="The Process"
            title="A Refined Acquisition"
            subtitle="From the first glance to the keys in your hand — three simple acts, every detail attended to."
          />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { n: 1, t: "Discover", d: "Browse our curated registry of distinguished automobiles, each verified by our concierge." },
              { n: 2, t: "Inquire", d: "Speak directly with the seller, request the inspection report, arrange a private viewing." },
              { n: 3, t: "Acquire", d: "Secure escrow, transparent paperwork, and white-glove delivery to your address." },
            ].map((s) => (
              <div key={s.n} className="deco-frame p-10 text-center bg-card space-y-5 group hover:shadow-gold transition-all">
                <RomanNumeral n={s.n} className="text-5xl" />
                <h3 className="font-display uppercase tracking-deco text-xl">{s.t}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </DecoSection>
    </AppShell>
  );
};

function FilterLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="font-display text-[10px] uppercase tracking-deco text-primary">
      {children}
    </label>
  );
}

function FilterSelect({
  label, value, onChange, options, className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  className?: string;
}) {
  return (
    <div className={`space-y-3 ${className ?? ""}`}>
      <FilterLabel>{label}</FilterLabel>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="h-12 w-full rounded-none bg-transparent border-2 border-primary/60 font-sans text-sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="rounded-none bg-card border-primary/40 max-h-72">
          <SelectItem value="all" className="rounded-none uppercase tracking-deco text-xs">All {label}s</SelectItem>
          {options.map((o) => (
            <SelectItem key={o} value={o} className="rounded-none text-sm">
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="deco-frame p-16 text-center space-y-6 bg-card">
      <div className="mx-auto deco-diamond" style={{ width: 80, height: 80 }}>
        <Filter className="h-6 w-6 text-primary" />
      </div>
      <h3 className="font-display uppercase tracking-deco text-2xl">No motorcars match</h3>
      <p className="text-muted-foreground max-w-md mx-auto">
        Refine your filters or broaden your search — our concierge can also be notified of your particular requirements.
      </p>
      <Button onClick={onReset}>Reset Search</Button>
    </div>
  );
}

export default Index;
