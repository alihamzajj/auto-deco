import { AppShell } from "@/components/AppShell";
import { Helmet } from "@/components/Helmet";
import { Button } from "@/components/ui/button";
import { DecoDivider } from "@/components/deco/DecoElements";
import { useEffect, useState, useRef } from "react";
import { toast } from "sonner";
import { getProfile, updateProfile } from "@/lib/api";

const Profile = () => {
  const [form, setForm] = useState({
    name: "Eleanor Vance",
    email: "eleanor@maisonmotors.com",
    phone: "+1 (212) 555-0142",
    location: "Manhattan, NY",
    bio: "Collector of pre-war marques. Particular about provenance.",
    avatar: "",
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  useEffect(() => {
    getProfile()
      .then((data) =>
        setForm({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          location: data.location || "",
          bio: data.bio || "",
          avatar: data.avatar || "",
        })
      )
      .catch(() => {
        toast.error("Could not load profile");
      });
  }, []);

  return (
    <AppShell>
      <Helmet title="Profile — JJ Motors" description="Manage your JJ Motors profile." />
      <div className="container py-16 max-w-3xl space-y-12">
        <div className="text-center space-y-3">
          <DecoDivider>The Curator</DecoDivider>
          <h1 className="font-display uppercase tracking-deco text-4xl md:text-5xl">Profile</h1>
        </div>

        <div className="deco-frame p-8 md:p-12 bg-card space-y-8">
          {/* Avatar */}
          <div className="flex items-center gap-6">
            <div className="deco-diamond" style={{ width: 80, height: 80 }}>
              <img src={form.avatar || "https://i.pravatar.cc/120"} alt="" className="w-14 h-14 object-cover" />
            </div>
            <div>
              <p className="font-display uppercase tracking-deco text-xl text-foreground">{form.name}</p>
              <p className="text-xs text-muted-foreground mt-1">Member since MMXXIV</p>
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                ref={fileInputRef}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (re) => {
                      setForm(f => ({ ...f, avatar: re.target?.result as string }));
                    };
                    reader.readAsDataURL(file);
                  }
                }} 
              />
              <Button type="button" variant="hairline" size="sm" className="mt-3" onClick={() => fileInputRef.current?.click()}>
                Change photo
              </Button>
            </div>
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await updateProfile(form);
              toast.success("Profile updated");
            }}
            className="grid md:grid-cols-2 gap-6 border-t border-primary/20 pt-8"
          >
            {[
              { k: "name", l: "Full Name" },
              { k: "email", l: "Email" },
              { k: "phone", l: "Phone" },
              { k: "location", l: "Location" },
            ].map(({ k, l }) => (
              <div key={k}>
                <label className="block font-display text-[10px] uppercase tracking-deco text-primary mb-2">{l}</label>
                <input
                  value={form[k as keyof typeof form]}
                  onChange={update(k as keyof typeof form)}
                  className="w-full h-12 px-3 bg-transparent border-b-2 border-primary/60 text-foreground focus:outline-none focus:border-primary transition-all"
                />
              </div>
            ))}
            <div className="md:col-span-2">
              <label className="block font-display text-[10px] uppercase tracking-deco text-primary mb-2">Bio</label>
              <textarea
                value={form.bio}
                onChange={update("bio")}
                rows={4}
                className="w-full bg-transparent border-2 border-primary/60 p-4 text-foreground focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div className="md:col-span-2 flex justify-end gap-3 pt-4 border-t border-primary/20">
              <Button type="button" variant="ghost">Cancel</Button>
              <Button type="submit" variant="default">Save Changes</Button>
            </div>
          </form>
        </div>
      </div>
    </AppShell>
  );
};

export default Profile;
