import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import AuthLayout from "../../components/auth/AuthLayout";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Checkbox } from "../../components/ui/checkbox";
import { Github, Facebook, Chrome as Google, Mail, Lock, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await login(email, password);
    setLoading(false);
  };

  return (
    <AuthLayout title="Login" subtitle="Secure access to your automation hub">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email or Username</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              id="email"
              type="text"
              placeholder="name@example.com"
              className="pl-10 bg-black/40 border-white/10"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label htmlFor="password">Password</Label>
            <Link to="/forgot-password" replace className="text-xs text-gold hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              id="password"
              type="password"
              className="pl-10 bg-black/40 border-white/10"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox id="remember" className="border-gold/30 data-[state=checked]:bg-gold" />
          <label htmlFor="remember" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            Remember me
          </label>
        </div>

        <Button type="submit" className="w-full bg-gold hover:bg-gold/90 text-black font-bold h-11" disabled={loading}>
          {loading ? "Authenticating..." : "Sign In"}
        </Button>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-[#121212] px-2 text-muted-foreground">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <Button variant="outline" className="border-white/10 hover:bg-white/5 h-11">
            <Google className="w-5 h-5" />
          </Button>
          <Button variant="outline" className="border-white/10 hover:bg-white/5 h-11">
            <Facebook className="w-5 h-5" />
          </Button>
          <Button variant="outline" className="border-white/10 hover:bg-white/5 h-11">
            <Github className="w-5 h-5" />
          </Button>
        </div>

        <Button variant="ghost" className="w-full mt-2 text-muted-foreground flex items-center gap-2 hover:bg-white/5">
          <Phone className="w-4 h-4" /> Sign in with Phone
        </Button>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-gold font-bold hover:underline">
            Sign up
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}