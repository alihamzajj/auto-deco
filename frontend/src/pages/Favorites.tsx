import { AppShell } from "@/components/AppShell";
import { CarCard } from "@/components/CarCard";
import { Helmet } from "@/components/Helmet";
import { DecoDivider } from "@/components/deco/DecoElements";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Car } from "@/lib/car";
import { getFavorites } from "@/lib/api";

const Favorites = () => {
  const [favs, setFavs] = useState<Car[]>([]);

  useEffect(() => {
    getFavorites()
      .then((res) => setFavs(res.items))
      .catch(() => setFavs([]));
  }, []);

  return (
    <AppShell>
      <Helmet title="Favorites — JJ Motors" description="Your saved motorcars." />
      <div className="container py-16 space-y-12">
        <div className="text-center space-y-3">
          <DecoDivider>The Vault</DecoDivider>
          <h1 className="font-display uppercase tracking-deco text-4xl md:text-5xl">Your Favorites</h1>
        </div>

        {favs.length === 0 ? (
          <div className="deco-frame p-16 text-center bg-card max-w-xl mx-auto space-y-4">
            <div className="mx-auto deco-diamond" style={{ width: 80, height: 80 }}>
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-display uppercase tracking-deco text-2xl">The Vault is empty</h3>
            <p className="text-muted-foreground">Tap the heart on any motorcar to save it here.</p>
            <Button asChild><Link to="/">Browse Collection</Link></Button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {favs.map((c) => <CarCard key={c.id} car={c} />)}
          </div>
        )}
      </div>
    </AppShell>
  );
};

export default Favorites;
