import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { getCar, buyCar } from "@/lib/api";
import { type Car, formatPrice } from "@/lib/car";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Helmet } from "@/components/Helmet";
import { DecoDivider } from "@/components/deco/DecoElements";

const Checkout = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState(false);
  
  const [form, setForm] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    phone: "",
    paymentMethod: "bank_transfer"
  });

  useEffect(() => {
    if (!id) return;
    getCar(id)
      .then(setCar)
      .catch(() => toast.error("Car not found"))
      .finally(() => setLoading(false));
  }, [id]);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [k]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!car) return;
    
    // Basic validation
    if (!form.fullName || !form.address || !form.phone || !form.city) {
      return toast.error("Please complete all required fields.");
    }
    
    setBuying(true);
    try {
      await buyCar(car.id, form);
      toast.success("Purchase successful! Motorcar acquired.");
      navigate("/purchases");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to complete checkout.");
    } finally {
      setBuying(false);
    }
  };

  if (loading) {
    return (
      <AppShell>
        <div className="container py-32 text-center text-muted-foreground">Loading checkout…</div>
      </AppShell>
    );
  }

  if (!car) {
    return (
      <AppShell>
        <div className="container py-32 text-center space-y-4">
          <h1 className="font-display uppercase tracking-deco text-4xl text-primary">Not Found</h1>
          <Button asChild><Link to="/">Return to Collection</Link></Button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <Helmet title={`Checkout - ${car.year} ${car.name} — JJ Motors`} description={`Checkout to acquire the ${car.year} ${car.name}.`} />
      <div className="container py-16 max-w-4xl space-y-12">
        <div className="text-center space-y-3">
          <DecoDivider>Finalize Acquisition</DecoDivider>
          <h1 className="font-display uppercase tracking-deco text-3xl md:text-5xl">Checkout</h1>
        </div>

        <div className="grid md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-7 deco-frame p-8 bg-card space-y-8">
            <h2 className="font-display uppercase tracking-deco text-primary border-b border-primary/30 pb-3">
              Customer Details
            </h2>
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="block font-display text-[10px] uppercase tracking-deco text-primary">Full Name / Entity *</label>
                <input required value={form.fullName} onChange={update("fullName")} className="w-full h-12 px-3 bg-transparent border-b-2 border-primary/60 text-foreground focus:outline-none focus:border-primary transition-all" />
              </div>
              
              <div className="space-y-2">
                <label className="block font-display text-[10px] uppercase tracking-deco text-primary">Billing/Shipping Address *</label>
                <input required value={form.address} onChange={update("address")} className="w-full h-12 px-3 bg-transparent border-b-2 border-primary/60 text-foreground focus:outline-none focus:border-primary transition-all" />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block font-display text-[10px] uppercase tracking-deco text-primary">City *</label>
                  <input required value={form.city} onChange={update("city")} className="w-full h-12 px-3 bg-transparent border-b-2 border-primary/60 text-foreground focus:outline-none focus:border-primary transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="block font-display text-[10px] uppercase tracking-deco text-primary">Postal Code / Zip</label>
                  <input value={form.postalCode} onChange={update("postalCode")} className="w-full h-12 px-3 bg-transparent border-b-2 border-primary/60 text-foreground focus:outline-none focus:border-primary transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-display text-[10px] uppercase tracking-deco text-primary">Contact Number *</label>
                <input required value={form.phone} onChange={update("phone")} className="w-full h-12 px-3 bg-transparent border-b-2 border-primary/60 text-foreground focus:outline-none focus:border-primary transition-all" />
              </div>

              <div className="space-y-2">
                <label className="block font-display text-[10px] uppercase tracking-deco text-primary">Payment Type</label>
                <select value={form.paymentMethod} onChange={update("paymentMethod")} className="w-full h-12 px-3 bg-card border-b-2 border-primary/60 text-foreground focus:outline-none focus:border-primary transition-all">
                  <option value="bank_transfer">Wire Transfer / Bank Transfer</option>
                  <option value="escrow">Escrow Service</option>
                  <option value="crypto">Cryptocurrency</option>
                </select>
              </div>
            </form>
          </div>

          <div className="md:col-span-5 deco-frame p-6 bg-card space-y-6 sticky top-24">
            <h2 className="font-display uppercase tracking-deco text-primary border-b border-primary/30 pb-3">
              Order Summary
            </h2>
            <div className="flex gap-4 items-center">
              <img src={car.image} alt={car.name} className="w-20 h-20 object-cover border border-primary/30" />
              <div>
                <p className="font-display uppercase tracking-deco text-sm">{car.year} {car.name}</p>
                <p className="text-muted-foreground text-xs">{car.model}</p>
              </div>
            </div>
            
            <div className="space-y-2 pt-4 border-t border-primary/20 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">List Price</span>
                <span className="font-display">{formatPrice(car.price)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Concierge Fee</span>
                <span className="font-display">Included</span>
              </div>
              <div className="flex justify-between border-t border-primary/30 pt-2 mt-2">
                <span className="font-display text-primary uppercase tracking-deco">Total Amount</span>
                <span className="font-display text-xl text-primary">{formatPrice(car.price)}</span>
              </div>
            </div>

            <Button 
              type="submit"
              form="checkout-form"
              disabled={buying}
              className="w-full bg-primary text-primary-foreground font-display tracking-deco uppercase text-sm h-12"
            >
              {buying ? "Authorizing..." : "Confirm Acquisition"}
            </Button>
            <p className="text-[10px] text-muted-foreground text-center">
              By confirming, you agree to our Terms of Acquisition & Delivery.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
};

export default Checkout;
