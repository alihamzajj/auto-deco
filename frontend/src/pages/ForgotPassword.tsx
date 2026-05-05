import { useState } from "react";
import { Link } from "react-router-dom";
import { AuthLayout, AuthInput } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Helmet } from "@/components/Helmet";
import { Mail } from "lucide-react";
import { forgotPassword } from "@/lib/api";
import { toast } from "sonner";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <>
      <Helmet title="Forgot Password — JJ Motors" description="Reset your JJ Motors account password." />
      <AuthLayout
        kicker={sent ? "Confirmation" : "Recovery"}
        title={sent ? "Check Your Email" : "Forgot Password"}
        subtitle={sent ? "Reset instructions are en route" : "We'll send a private link to your address"}
        footer={<Link to="/login" className="text-primary font-display uppercase tracking-deco text-xs hover:underline">← Back to Sign In</Link>}
      >
        {sent ? (
          <div className="text-center space-y-6 py-4">
            <div className="mx-auto deco-diamond" style={{ width: 72, height: 72 }}>
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <p className="text-foreground/90">
              A reset link has been delivered to <span className="text-primary">{email}</span>.
              Please check your correspondence.
            </p>
            <Button variant="hairline" onClick={() => setSent(false)} className="w-full">Use a different email</Button>
          </div>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!email.includes("@")) return;
              try {
                await forgotPassword(email);
                setSent(true);
              } catch (error) {
                toast.error(error instanceof Error ? error.message : "Could not send reset link");
              }
            }}
            className="space-y-6"
          >
            <AuthInput label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
            <Button type="submit" variant="default" size="lg" className="w-full">Send Reset Link</Button>
          </form>
        )}
      </AuthLayout>
    </>
  );
};

export default ForgotPassword;
