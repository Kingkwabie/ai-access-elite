import { useState } from "react";
import AuthLayout from "../../components/auth/AuthLayout";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Mail, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    toast.success("Recovery link sent to your email!");
  };

  if (sent) {
    return (
      <AuthLayout title="Check Email" subtitle="We've sent recovery instructions">
        <div className="text-center space-y-6">
          <p className="text-muted-foreground">
            If an account exists for {email}, you'll receive a password reset link shortly.
          </p>
          <Button asChild className="w-full bg-gold hover:bg-gold/90 text-black font-bold h-11">
            <Link to="/login">Back to Login</Link>
          </Button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Recover Account" subtitle="Enter your email to reset password">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              className="pl-10 bg-black/40 border-white/10"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <Button type="submit" className="w-full bg-gold hover:bg-gold/90 text-black font-bold h-11">
          Send Recovery Link
        </Button>

        <Link to="/login" className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Login
        </Link>
      </form>
    </AuthLayout>
  );
}