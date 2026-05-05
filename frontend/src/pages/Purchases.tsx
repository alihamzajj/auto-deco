import { Link } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { formatPrice, type Car } from "@/lib/car";
import { Button } from "@/components/ui/button";
import { Helmet } from "@/components/Helmet";
import { DecoDivider, RomanNumeral } from "@/components/deco/DecoElements";
import { Eye, Car as CarIcon, MapPin } from "lucide-react";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { getMyPurchases } from "@/lib/api";

const Purchases = () => {
  const [purchases, setPurchases] = useState<Car[]>([]);

  useEffect(() => {
    getMyPurchases()
      .then((res) => {
        setPurchases(res.items);
      })
      .catch(() => toast.error("Could not load your purchases"));
  }, []);

  return (
    <AppShell>
      <Helmet title="My Purchases — JJ Motors" description="View your acquired motorcars." />

      <div className="container py-16 space-y-12">
        <div className="text-center space-y-3">
          <DecoDivider>Your Collection</DecoDivider>
          <h1 className="font-display uppercase tracking-deco text-4xl md:text-5xl">My Purchases</h1>
        </div>

        <div className="flex justify-between items-center">
          <p className="text-muted-foreground">{purchases.length} motorcars acquired</p>
          <Button variant="default" asChild>
            <Link to="/">Browse Collection</Link>
          </Button>
        </div>

        {purchases.length === 0 ? (
          <div className="deco-frame p-16 text-center bg-card space-y-4">
            <RomanNumeral n={0} className="text-4xl" />
            <h3 className="font-display uppercase tracking-deco text-2xl">No purchases yet</h3>
            <p className="text-muted-foreground">Your acquired motorcars will appear here.</p>
            <Button asChild><Link to="/">Explore the Catalog</Link></Button>
          </div>
        ) : (
          <div className="space-y-4">
            {purchases.map((car) => (
              <article key={car.id} className="deco-frame p-6 bg-card grid md:grid-cols-12 gap-6 items-center">
                <Link to={`/car/${car.id}`} className="md:col-span-3">
                  <div className="border border-primary/30 overflow-hidden">
                    <img src={car.image} alt={car.name} className="w-full aspect-[4/3] object-cover" loading="lazy" />
                  </div>
                </Link>

                <div className="md:col-span-6 space-y-2">
                  <span className="inline-block border border-primary px-2 py-0.5 font-display text-[10px] uppercase tracking-deco text-primary">
                    Acquired
                  </span>
                  <h3 className="font-display uppercase tracking-deco text-xl">{car.year} {car.name} {car.model}</h3>
                  <p className="font-display text-2xl text-primary">{formatPrice(car.price)}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-3">
                    <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {car.views} views</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {car.location}</span>
                  </p>
                </div>

                <div className="md:col-span-3 flex justify-end">
                  <Button variant="outline" size="sm" asChild>
                    <Link to={`/car/${car.id}`}><CarIcon className="h-3.5 w-3.5 mr-1" /> View Details</Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
};

export default Purchases;
