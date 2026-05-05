import { Link } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { formatPrice, type Car } from "@/lib/car";
import { Button } from "@/components/ui/button";
import { Helmet } from "@/components/Helmet";
import { DecoDivider, RomanNumeral } from "@/components/deco/DecoElements";
import { Edit, Trash2, CheckCircle2, Eye, TrendingUp, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { deleteListing, getMyListings, markSold } from "@/lib/api";

const statusStyles = {
  active: "border-primary text-primary",
  pending: "border-secondary-foreground/60 text-foreground/70",
  sold: "border-muted-foreground text-muted-foreground",
};

const MyListings = () => {
  const [listings, setListings] = useState<Car[]>([]);
  const [inquiries, setInquiries] = useState(0);

  useEffect(() => {
    getMyListings()
      .then((res) => {
        setListings(res.items);
        setInquiries(res.analytics.inquiries);
      })
      .catch(() => toast.error("Could not load your listings"));
  }, []);

  const remove = async (id: string) => {
    await deleteListing(id);
    setListings((l) => l.filter((c) => c.id !== id));
    toast.success("Listing removed");
  };
  const onMarkSold = async (id: string) => {
    await markSold(id);
    setListings((l) => l.map((c) => (c.id === id ? { ...c, status: "sold" as const } : c)));
    toast.success("Marked as sold");
  };

  const totalViews = listings.reduce((s, c) => s + c.views, 0);
  const activeCount = listings.filter((c) => c.status === "active").length;

  return (
    <AppShell>
      <Helmet title="My Listings — JJ Motors" description="Manage your car listings, track views, and respond to inquiries." />

      <div className="container py-16 space-y-12">
        <div className="text-center space-y-3">
          <DecoDivider>Your Registry</DecoDivider>
          <h1 className="font-display uppercase tracking-deco text-4xl md:text-5xl">My Listings</h1>
        </div>

        {/* Analytics */}
        <div className="grid md:grid-cols-3 gap-px bg-primary/30">
          <Stat icon={Eye} label="Total Views" value={totalViews.toLocaleString()} />
          <Stat icon={TrendingUp} label="Active Listings" value={activeCount.toString()} />
          <Stat icon={MessageSquare} label="Inquiries" value={String(inquiries)} />
        </div>

        <div className="flex justify-between items-center">
          <p className="text-muted-foreground">{listings.length} listings in your collection</p>
          <Button variant="default" asChild>
            <Link to="/sell">+ List New Car</Link>
          </Button>
        </div>

        {listings.length === 0 ? (
          <div className="deco-frame p-16 text-center bg-card space-y-4">
            <RomanNumeral n={0} className="text-4xl" />
            <h3 className="font-display uppercase tracking-deco text-2xl">Your registry is empty</h3>
            <p className="text-muted-foreground">List your first motorcar to begin.</p>
            <Button asChild><Link to="/sell">List a Car</Link></Button>
          </div>
        ) : (
          <div className="space-y-4">
            {listings.map((car) => (
              <article key={car.id} className="deco-frame p-6 bg-card grid md:grid-cols-12 gap-6 items-center">
                <Link to={`/car/${car.id}`} className="md:col-span-3">
                  <div className="border border-primary/30 overflow-hidden">
                    <img src={car.image} alt={car.name} className="w-full aspect-[4/3] object-cover" loading="lazy" />
                  </div>
                </Link>

                <div className="md:col-span-5 space-y-2">
                  <span className={cn("inline-block border px-2 py-0.5 font-display text-[10px] uppercase tracking-deco", statusStyles[car.status])}>
                    {car.status}
                  </span>
                  <h3 className="font-display uppercase tracking-deco text-xl">{car.year} {car.name} {car.model}</h3>
                  <p className="font-display text-2xl text-primary">{formatPrice(car.price)}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-3">
                    <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {car.views} views</span>
                    <span>·</span>
                    <span>{car.location}</span>
                  </p>
                </div>

                <div className="md:col-span-4 flex flex-wrap gap-2 justify-end">
                  <Button variant="hairline" size="sm">
                    <Edit className="h-3.5 w-3.5 mr-1" /> Edit
                  </Button>
                  {car.status !== "sold" && (
                    <Button variant="outline" size="sm" onClick={() => onMarkSold(car.id)}>
                      <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Mark Sold
                    </Button>
                  )}
                  <Button variant="destructive" size="sm" onClick={() => remove(car.id)}>
                    <Trash2 className="h-3.5 w-3.5" />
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

function Stat({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="bg-card p-8 flex items-center gap-5">
      <Icon className="h-8 w-8 text-primary" />
      <div>
        <p className="font-display text-3xl text-foreground">{value}</p>
        <p className="font-display text-[10px] uppercase tracking-deco text-muted-foreground mt-1">{label}</p>
      </div>
    </div>
  );
}

export default MyListings;
