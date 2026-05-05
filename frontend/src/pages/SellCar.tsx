import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Helmet } from "@/components/Helmet";
import { DecoDivider, RomanNumeral } from "@/components/deco/DecoElements";
import { Upload, X, Check } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { createListing, getCars } from "@/lib/api";
import { useEffect } from "react";

const STEPS = [
  { n: 1, t: "Vehicle" },
  { n: 2, t: "Details" },
  { n: 3, t: "Photos" },
  { n: 4, t: "Review" },
];

const SellCar = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "", model: "", year: "", price: "", location: "", color: "",
    mileage: "", fuel: "Petrol", transmission: "Automatic", condition: "Excellent",
    description: "", phone: "",
  });
  const [photos, setPhotos] = useState<string[]>([]);
  const [models, setModels] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [locations, setLocations] = useState<string[]>([]);

  useEffect(() => {
    getCars({ status: "all" })
      .then((res) => {
        setModels(res.filters.models);
        setColors(res.filters.colors);
        setLocations(res.filters.locations);
      })
      .catch(() => {
        setModels(["Roadster", "Coupe", "Saloon", "GT"]);
        setColors(["Black", "Cream", "Burgundy", "Obsidian"]);
        setLocations(["Manhattan, NY", "Miami, FL"]);
      });
  }, []);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const onUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const remainingSlots = 8 - photos.length;
    files.slice(0, remainingSlots).forEach((f) => {
      const reader = new FileReader();
      reader.onload = (re) => {
        if (re.target?.result) {
          setPhotos((prev) => [...prev, re.target!.result as string]);
        }
      };
      reader.readAsDataURL(f);
    });
  };

  const next = () => {
    if (step === 1 && (!form.name || !form.model || !form.year)) {
      toast.error("Please complete vehicle details.");
      return;
    }
    if (step === 2 && (!form.price || !form.mileage || !form.location)) {
      toast.error("Please complete listing details.");
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };
  const back = () => setStep((s) => Math.max(1, s - 1));

  const submit = async () => {
    await createListing({
      ...form,
      year: Number(form.year),
      price: Number(form.price),
      mileage: Number(form.mileage),
      image: photos[0],
      gallery: photos,
    });
    toast.success("Listing posted to the registry");
    setTimeout(() => navigate("/listings"), 600);
  };

  return (
    <AppShell>
      <Helmet title="List Your Motorcar — JJ Motors" description="Post your distinguished motorcar to our curated registry." />

      <div className="container py-16 max-w-5xl">
        <div className="text-center space-y-4 mb-16">
          <DecoDivider>The Consignment</DecoDivider>
          <h1 className="font-display uppercase tracking-deco text-4xl md:text-5xl">List Your Motorcar</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Four refined acts to publish your listing to discerning collectors worldwide.
          </p>
        </div>

        {/* Stepper */}
        <ol className="flex items-center justify-center gap-3 md:gap-6 mb-16 flex-wrap">
          {STEPS.map((s, i) => (
            <li key={s.n} className="flex items-center gap-3">
              <div className={cn(
                "flex items-center gap-3 px-4 py-3 border-2 transition-all",
                step === s.n ? "border-primary text-primary shadow-gold-subtle" :
                step > s.n ? "border-primary/60 text-primary/70" : "border-primary/20 text-muted-foreground",
              )}>
                {step > s.n
                  ? <Check className="h-4 w-4" />
                  : <RomanNumeral n={s.n} className="text-base" />}
                <span className="font-display text-xs uppercase tracking-deco">{s.t}</span>
              </div>
              {i < STEPS.length - 1 && <span className="hidden md:block h-px w-8 bg-primary/40" />}
            </li>
          ))}
        </ol>

        <div className="deco-frame p-8 md:p-12 bg-card space-y-8">
          {step === 1 && (
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Car Name" value={form.name} onChange={update("name")} placeholder="Phantom" />
              <FormSelect label="Model" value={form.model} onChange={update("model")} options={models} />
              <FormField label="Year" value={form.year} onChange={update("year")} placeholder="2024" type="number" />
              <FormField label="Color" value={form.color} onChange={update("color")} placeholder="e.g. Obsidian Black" />
            </div>
          )}

          {step === 2 && (
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Price (USD)" value={form.price} onChange={update("price")} placeholder="120000" type="number" />
              <FormField label="Mileage" value={form.mileage} onChange={update("mileage")} placeholder="8500" type="number" />
              <FormField label="Location" value={form.location} onChange={update("location")} placeholder="e.g. Miami, FL" />
              <FormSelect label="Fuel Type" value={form.fuel} onChange={update("fuel")} options={["Petrol", "Diesel", "Electric", "Hybrid"]} />
              <FormSelect label="Transmission" value={form.transmission} onChange={update("transmission")} options={["Automatic", "Manual"]} />
              <FormSelect label="Condition" value={form.condition} onChange={update("condition")} options={["New", "Used", "Excellent"]} />
              <div className="md:col-span-2">
                <label className="block font-display text-[10px] uppercase tracking-deco text-primary mb-2">Description</label>
                <textarea
                  value={form.description}
                  onChange={update("description")}
                  rows={5}
                  placeholder="Tell collectors what makes this car distinguished…"
                  className="w-full bg-transparent border-2 border-primary/60 p-4 text-foreground focus:outline-none focus:border-primary focus:shadow-[0_4px_10px_rgba(212,175,55,0.2)] transition-all"
                />
              </div>
              <FormField label="Contact Phone" value={form.phone} onChange={update("phone")} placeholder="+1 (212) 555-0100" className="md:col-span-2" />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <label className="border-2 border-dashed border-primary/60 p-12 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-all">
                <Upload className="h-10 w-10 text-primary mb-4" />
                <p className="font-display uppercase tracking-deco text-sm text-foreground">Upload Photographs</p>
                <p className="text-xs text-muted-foreground mt-2">Up to 8 images · JPG or PNG</p>
                <input type="file" accept="image/*" multiple onChange={onUpload} className="hidden" />
              </label>

              {photos.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {photos.map((src, i) => (
                    <div key={i} className="relative border-2 border-primary/40 group">
                      <img src={src} alt="" className="w-full aspect-square object-cover" />
                      <button
                        onClick={() => setPhotos(photos.filter((_, j) => j !== i))}
                        className="absolute top-2 right-2 h-8 w-8 bg-background/90 border border-primary flex items-center justify-center text-primary hover:bg-destructive hover:text-destructive-foreground transition-colors"
                        aria-label="Remove photo"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <h3 className="font-display uppercase tracking-deco text-xl text-primary">Confirm Listing</h3>
              <dl className="grid sm:grid-cols-2 gap-4 border border-primary/30 p-6">
                {[
                  ["Vehicle", `${form.year} ${form.name} ${form.model}`],
                  ["Color", form.color],
                  ["Price", form.price ? `$${Number(form.price).toLocaleString()}` : "—"],
                  ["Mileage", form.mileage ? `${Number(form.mileage).toLocaleString()} mi` : "—"],
                  ["Location", form.location],
                  ["Condition", form.condition],
                  ["Fuel / Trans", `${form.fuel} · ${form.transmission}`],
                  ["Photos", `${photos.length} attached`],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-display text-[10px] uppercase tracking-deco text-muted-foreground">{k}</dt>
                    <dd className="text-foreground mt-1">{v || "—"}</dd>
                  </div>
                ))}
              </dl>
              {form.description && (
                <div>
                  <p className="font-display text-[10px] uppercase tracking-deco text-muted-foreground mb-2">Description</p>
                  <p className="text-foreground/90 leading-relaxed border-l-2 border-primary pl-4">{form.description}</p>
                </div>
              )}
            </div>
          )}

          <div className="flex justify-between border-t border-primary/20 pt-8">
            <Button variant="ghost" onClick={back} disabled={step === 1}>← Previous</Button>
            {step < 4
              ? <Button variant="default" onClick={next}>Continue →</Button>
              : <Button variant="default" onClick={submit}>Post Listing</Button>}
          </div>
        </div>
      </div>
    </AppShell>
  );
};

function FormField({
  label, value, onChange, placeholder, type = "text", className,
}: {
  label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string; type?: string; className?: string;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className={className}>
      <label htmlFor={id} className="block font-display text-[10px] uppercase tracking-deco text-primary mb-2">{label}</label>
      <input
        id={id}
        value={value}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
        className="w-full h-12 px-3 bg-transparent border-b-2 border-primary/60 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:shadow-[0_4px_10px_rgba(212,175,55,0.2)] transition-all"
      />
    </div>
  );
}

function FormSelect({
  label, value, onChange, options,
}: {
  label: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; options: string[];
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div>
      <label htmlFor={id} className="block font-display text-[10px] uppercase tracking-deco text-primary mb-2">{label}</label>
      <select
        id={id}
        value={value}
        onChange={onChange}
        className="w-full h-12 px-3 bg-transparent border-b-2 border-primary/60 text-foreground focus:outline-none focus:border-primary appearance-none cursor-pointer"
        style={{ backgroundImage: "linear-gradient(45deg, transparent 50%, hsl(var(--primary)) 50%), linear-gradient(135deg, hsl(var(--primary)) 50%, transparent 50%)", backgroundPosition: "calc(100% - 18px) 50%, calc(100% - 13px) 50%", backgroundSize: "5px 5px", backgroundRepeat: "no-repeat" }}
      >
        <option value="" className="bg-card">Select…</option>
        {options.map((o) => <option key={o} value={o} className="bg-card">{o}</option>)}
      </select>
    </div>
  );
}

export default SellCar;
