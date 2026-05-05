import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout, AuthInput } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Helmet } from "@/components/Helmet";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { login } from "@/lib/api";

const Login = () => {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ id?: string; pw?: string }>({});

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err: typeof errors = {};
    if (!identifier.trim()) err.id = "Required";
    if (password.length < 4) err.pw = "Password too short";
    setErrors(err);
    if (Object.keys(err).length) return;
    try {
      await login(identifier, password);
      toast.success("Welcome back");
      setTimeout(() => navigate("/"), 400);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Login failed");
    }
  };

  return (
    <>
      <Helmet title="Sign In — JJ Motors" description="Sign in to your JJ Motors account." />
      <AuthLayout
        kicker="Members Only"
        title="Sign In"
        subtitle="Welcome back to the registry"
        footer={
          <>
            Don't have an account?{" "}
            <Link to="/register" className="text-primary font-display uppercase tracking-deco text-xs hover:underline">
              Register
            </Link>
          </>
        }
      >
        <form onSubmit={submit} className="space-y-6">
          <AuthInput
            label="Email or Phone"
            value={identifier}
            onChange={setIdentifier}
            placeholder="you@example.com"
            error={errors.id}
          />
          <AuthInput
            label="Password"
            type={show ? "text" : "password"}
            value={password}
            onChange={setPassword}
            placeholder="••••••••"
            error={errors.pw}
            rightAdornment={
              <button type="button" onClick={() => setShow((v) => !v)} className="h-8 w-8 flex items-center justify-center text-muted-foreground hover:text-primary">
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded-none border-2 border-primary bg-transparent accent-primary"
              />
              <span className="font-display uppercase tracking-deco text-muted-foreground">Remember me</span>
            </label>
            <Link to="/forgot-password" className="font-display uppercase tracking-deco text-primary hover:underline">
              Forgot?
            </Link>
          </div>

          <Button type="submit" variant="default" size="lg" className="w-full">Sign In</Button>

          <div className="relative py-2">
            <div className="absolute inset-x-0 top-1/2 h-px bg-primary/20" />
            <span className="relative bg-card px-3 font-display text-[10px] uppercase tracking-deco text-muted-foreground inline-block left-1/2 -translate-x-1/2">or</span>
          </div>

          <Button type="button" variant="hairline" size="lg" className="w-full">
            <svg className="h-4 w-4" viewBox="0 0 24 24"><path fill="currentColor" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/></svg>
            Continue with Google
          </Button>
        </form>
      </AuthLayout>
    </>
  );
};

export default Login;
