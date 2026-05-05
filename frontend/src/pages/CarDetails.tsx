import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { formatMiles, formatPrice, type Car } from "@/lib/car";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Helmet } from "@/components/Helmet";
import { DecoDivider, DecoHeading, RomanNumeral } from "@/components/deco/DecoElements";
import {
  ArrowLeft, Heart, MapPin, Phone, Star, Users, Gauge, Fuel,
  Settings as Cog, Award, Flag, Share2, Shield,
} from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { getCar } from "@/lib/api";

const reviews = [
  {
    name: "Beatrice Whitcombe",
    rating: 5,
    body: "An impeccable transaction from start to finish. The car arrived exactly as described — perhaps better.",
    when: "2 weeks ago",
  },
  {
    name: "Augustus Kerr",
    rating: 5,
    body: "The seller's knowledge and presentation set a new standard. Concierge service was extraordinary.",
    when: "1 month ago",
  },
];

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggle } = useFavorites();
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getCar(id)
      .then((data) => setCar(data))
      .catch(() => setCar(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <AppShell>
        <div className="container py-32 text-center">
          <p className="text-muted-foreground">Loading lot…</p>
        </div>
      </AppShell>
    );
  }

  if (!car) {
    return (
      <AppShell>
        <div className="container py-32 text-center">
          <h1 className="font-display uppercase tracking-deco text-4xl text-primary">Lot not found</h1>
          <p className="mt-4 text-muted-foreground">This motorcar is no longer in our registry.</p>
          <Button className="mt-8" onClick={() => navigate("/")}>← Return to Collection</Button>
        </div>
      </AppShell>
    );
  }

  const fav = isFavorite(car.id);

  const specs = [
    { icon: Users, label: "Seats", value: `${car.seats} passengers` },
    { icon: Gauge, label: "Mileage", value: formatMiles(car.mileage) },
    { icon: Fuel, label: "Fuel", value: car.fuel },
    { icon: Cog, label: "Transmission", value: car.transmission },
    { icon: Award, label: "Condition", value: car.condition },
    { icon: MapPin, label: "Location", value: car.location },
  ];

  return (
    <AppShell>
      <Helmet
        title={`${car.year} ${car.name} ${car.model} — JJ Motors`}
        description={`${car.condition} ${car.year} ${car.name} ${car.model} in ${car.color}, ${formatMiles(car.mileage)}. ${formatPrice(car.price)}.`}
      />

      <div className="container py-10">
        <Button variant="ghost" size="sm" asChild className="mb-8">
          <Link to="/"><ArrowLeft className="h-4 w-4 mr-1" /> Back to Collection</Link>
        </Button>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* GALLERY */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative border-2 border-primary p-3">
              <span aria-hidden className="absolute -top-2 -left-2 h-5 w-5 border-t-2 border-l-2 border-primary" />
              <span aria-hidden className="absolute -bottom-2 -right-2 h-5 w-5 border-b-2 border-r-2 border-primary" />
              <div className="border border-primary/40 overflow-hidden bg-card">
                <img
                  src={car.gallery[activeImg]}
                  alt={`${car.year} ${car.name} ${car.model}`}
                  width={1024}
                  height={768}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <span className="absolute top-6 right-6 bg-primary text-primary-foreground px-3 py-1 font-display text-xs tracking-deco">
                {car.condition}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {car.gallery.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  aria-label={`View image ${i + 1}`}
                  className={cn(
                    "border-2 overflow-hidden aspect-[4/3] transition-all",
                    activeImg === i ? "border-primary shadow-gold-subtle" : "border-primary/30 hover:border-primary/70",
                  )}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* SUMMARY + ACTIONS */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="font-display text-xs uppercase tracking-deco-wide text-muted-foreground">{car.year} · {car.color}</p>
              <h1 className="mt-2 font-display uppercase tracking-deco text-4xl md:text-5xl text-foreground">
                {car.name}
              </h1>
              <p className="font-display text-lg text-primary mt-1 tracking-deco uppercase">{car.model}</p>
            </div>

            <div className="flex items-baseline gap-3 border-y border-primary/30 py-6">
              <span className="font-display text-4xl text-primary">{formatPrice(car.price)}</span>
              <span className="font-display text-xs uppercase tracking-deco text-muted-foreground">Reserve Price</span>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="border border-primary/50 px-3 py-1 font-display text-[10px] uppercase tracking-deco text-primary">{car.highlight}</span>
              <span className="border border-primary/50 px-3 py-1 font-display text-[10px] uppercase tracking-deco text-primary">{car.fuel}</span>
              <span className="border border-primary/50 px-3 py-1 font-display text-[10px] uppercase tracking-deco text-primary">{car.transmission}</span>
            </div>

            {/* SELLER CARD */}
            <div className="deco-frame p-6 bg-card space-y-5">
              <div className="flex items-center gap-4">
                <div className="deco-diamond" style={{ width: 56, height: 56 }}>
                  <img src={car.seller.avatar} alt="" className="w-10 h-10 object-cover" />
                </div>
                <div className="flex-1">
                  <p className="font-display uppercase tracking-deco text-sm text-foreground">{car.seller.name}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <MapPin className="h-3 w-3 text-primary" /> {car.seller.location}
                  </p>
                </div>
                {car.seller.verified && (
                  <span className="flex items-center gap-1 border border-primary px-2 py-1 font-display text-[10px] uppercase tracking-deco text-primary">
                    <Shield className="h-3 w-3" /> Verified
                  </span>
                )}
              </div>

              {car.status === "sold" ? (
                <div className="pt-4 border-t border-primary/20">
                  <div className="w-full py-3 font-display uppercase tracking-deco text-center text-muted-foreground border border-muted-foreground/30 bg-muted/10">
                    Acquired
                  </div>
                </div>
              ) : (
                <div className="space-y-3 pt-4 border-t border-primary/20">
                  <Button 
                    variant="default" 
                    size="default" 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                    asChild
                  >
                    <Link to={`/checkout/${car.id}`}>Acquire Motorcar</Link>
                  </Button>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" size="default" className="w-full border-primary/30 text-foreground hover:bg-primary/10 transition-colors">
                      <Phone className="h-4 w-4 mr-1" /> Contact
                    </Button>
                    <Button variant="outline" size="default" className="w-full border-primary/30 text-foreground hover:bg-primary/10 transition-colors" onClick={() => toggle(car.id)}>
                      <Heart className={cn("h-4 w-4 mr-1", fav && "fill-current")} /> {fav ? "Saved" : "Save"}
                    </Button>
                  </div>
                </div>
              )}

              <div className="flex justify-between text-xs text-muted-foreground pt-2">
                <button className="flex items-center gap-1 hover:text-primary transition-colors">
                  <Share2 className="h-3 w-3" /> Share
                </button>
                <button className="flex items-center gap-1 hover:text-destructive transition-colors">
                  <Flag className="h-3 w-3" /> Report listing
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SPECS */}
        <section className="mt-20">
          <DecoDivider>Particulars</DecoDivider>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-primary/30">
            {specs.map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-card p-6 space-y-3">
                <Icon className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-display text-[10px] uppercase tracking-deco text-muted-foreground">{label}</p>
                  <p className="font-display text-sm text-foreground mt-1">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* DESCRIPTION */}
        <section className="mt-20 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <DecoDivider>Description</DecoDivider>
            <p className="text-foreground/90 text-lg leading-relaxed">{car.description}</p>
            <p className="text-muted-foreground leading-relaxed">
              Inspected by our master technicians, complete with documented service history and a
              30-day satisfaction guarantee. Concierge delivery worldwide.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="deco-frame p-6 bg-card space-y-4">
              <h3 className="font-display uppercase tracking-deco text-sm text-primary">Provenance</h3>
              <dl className="space-y-3 text-sm">
                {[
                  ["Year", car.year],
                  ["Origin", car.location],
                  ["Owners", "1 — Original"],
                  ["Service", "Full history"],
                  ["Inspection", "Concours-grade"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-primary/15 pb-2">
                    <dt className="text-muted-foreground uppercase tracking-deco text-xs">{k}</dt>
                    <dd className="text-foreground font-display">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="mt-24">
          <DecoHeading kicker="Testimonials" title="Notes from the Hall" />
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {reviews.map((r, i) => (
              <article key={i} className="deco-frame p-8 bg-card space-y-4">
                <div className="flex items-center justify-between">
                  <RomanNumeral n={i + 1} className="text-2xl" />
                  <div className="flex gap-0.5">
                    {Array.from({ length: r.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
                <p className="text-foreground/90 italic leading-relaxed">"{r.body}"</p>
                <div className="border-t border-primary/20 pt-4 flex justify-between text-xs">
                  <span className="font-display uppercase tracking-deco text-primary">{r.name}</span>
                  <span className="text-muted-foreground">{r.when}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
};

export default CarDetails;
