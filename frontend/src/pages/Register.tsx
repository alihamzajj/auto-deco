import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout, AuthInput } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Helmet } from "@/components/Helmet";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { register } from "@/lib/api";

function strength(pw: string): { score: number; label: string; color: string } {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return [
    { score: 0, label: "—", color: "bg-muted" },
    { score: 1, label: "Weak", color: "bg-destructive" },
    { score: 2, label: "Fair", color: "bg-yellow-600" },
    { score: 3, label: "Good", color: "bg-primary/70" },
    { score: 4, label: "Strong", color: "bg-primary" },
  ][s];
}

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [role, setRole] = useState<"buyer" | "seller">("buyer");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: keyof typeof form) => (v: string) => setForm({ ...form, [k]: v });
  const s = strength(form.password);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (form.name.trim().length < 2) err.name = "Please enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Invalid email";
    if (form.phone.length < 6) err.phone = "Invalid phone";
    if (s.score < 2) err.password = "Choose a stronger password";
    if (form.password !== form.confirm) err.confirm = "Passwords do not match";
    setErrors(err);
    if (Object.keys(err).length) return;
    try {
      await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role,
      });
      toast.success("Welcome to JJ Motors");
      setTimeout(() => navigate("/"), 500);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Registration failed");
    }
  };

  return (
    <>
      <Helmet title="Register — JJ Motors" description="Join the JJ Motors registry." />
      <AuthLayout
        kicker="New Member"
        title="Create Account"
        subtitle="Join the registry of distinguished collectors"
        footer={
          <>Already a member? <Link to="/login" className="text-primary font-display uppercase tracking-deco text-xs hover:underline">Sign In</Link></>
        }
      >
        <form onSubmit={submit} className="space-y-5">
          <AuthInput label="Full Name" value={form.name} onChange={set("name")} placeholder="Eleanor Vance" error={errors.name} />
          <AuthInput label="Email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" error={errors.email} />
          <AuthInput label="Phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="+1 (212) 555-0142" error={errors.phone} />

          <div>
            <AuthInput
              label="Password"
              type={show ? "text" : "password"}
              value={form.password}
              onChange={set("password")}
              placeholder="••••••••"
              error={errors.password}
              rightAdornment={
                <button type="button" onClick={() => setShow((v) => !v)} className="h-8 w-8 flex items-center justify-center text-muted-foreground hover:text-primary">
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              }
            />
            {form.password && (
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 flex gap-1">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={cn("h-1 flex-1", i <= s.score ? s.color : "bg-muted")} />
                  ))}
                </div>
                <span className="font-display text-[10px] uppercase tracking-deco text-muted-foreground">{s.label}</span>
              </div>
            )}
          </div>

          <AuthInput label="Confirm Password" type={show ? "text" : "password"} value={form.confirm} onChange={set("confirm")} placeholder="••••••••" error={errors.confirm} />

          <div>
            <label className="block font-display text-[10px] uppercase tracking-deco text-primary mb-3">I am a…</label>
            <div className="grid grid-cols-2 gap-3">
              {(["buyer", "seller"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={cn(
                    "border-2 py-3 font-display text-xs uppercase tracking-deco transition-all",
                    role === r ? "border-primary text-primary bg-primary/10 shadow-gold-subtle" : "border-primary/30 text-muted-foreground hover:border-primary/60",
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" variant="default" size="lg" className="w-full">Create Account</Button>
        </form>
      </AuthLayout>
    </>
  );
};

export default Register;
