import { motion } from "framer-motion";
import { Check, Zap, Crown, Shield, Star, Rocket } from "lucide-react";
import { Button } from "../../components/ui/button";
import { useAuth } from "../../context/AuthContext";
import { cn } from "../../lib/utils";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Start your automation journey with essential tools.",
    features: [
      "5 Browser Profiles",
      "Basic SEO Analytics",
      "1 Automation Workflow",
      "Public Proxies Only",
      "Community Support",
    ],
    icon: Shield,
    color: "white",
    cta: "Current Plan",
  },
  {
    name: "Basic",
    price: "$49",
    description: "Perfect for scaling your traffic and SEO efforts.",
    features: [
      "25 Browser Profiles",
      "Advanced SEO Suite",
      "5 Automation Workflows",
      "Dedicated Residential Proxies",
      "Priority Email Support",
      "Weekly Reports",
    ],
    icon: Star,
    color: "cyan-400",
    cta: "Upgrade to Basic",
  },
  {
    name: "Pro",
    price: "$149",
    description: "Professional grade automation for large scale operations.",
    features: [
      "100 Browser Profiles",
      "Multi-session Automation",
      "25 Automation Workflows",
      "Global Proxy Network",
      "Direct API Access",
      "Custom Fingerprint Tools",
      "Real-time Dashboard",
    ],
    icon: Zap,
    color: "gold",
    cta: "Go Pro Now",
    popular: true,
  },
  {
    name: "VIP Elite",
    price: "$499",
    description: "Unrestricted access with white-glove support and custom features.",
    features: [
      "Unlimited Browser Profiles",
      "Unlimited Workflows",
      "VIP Premium Proxies",
      "High-speed Priority Processing",
      "Dedicated Success Manager",
      "Custom Workflow Design",
      "Early Access to AI Tools",
      "One-time Strategic Setup",
    ],
    icon: Rocket,
    color: "gold",
    cta: "Access VIP Elite",
    lux: true,
  },
];

export default function Pricing() {
  const { user, updateSubscription } = useAuth();

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-black text-gradient-gold">
          Elevate Your Performance
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Choose the membership that powers your ambition. Secure, scalable, and built for professional automation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {plans.map((plan, i) => {
          const isCurrent = user?.plan === plan.name;
          const isGold = plan.color === "gold";

          return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative glass rounded-3xl p-8 flex flex-col border-white/5 transition-all duration-500 hover:scale-[1.02]",
                plan.popular && "border-gold/30 shadow-gold bg-gold/5 scale-[1.05] z-10",
                plan.lux && "border-gold/50 bg-gradient-to-b from-gold/10 to-transparent"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-black px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              {plan.lux && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold via-white to-gold text-black px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-1">
                  <Crown className="w-3 h-3" /> VIP Elite
                </div>
              )}

              <div className="mb-6">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center mb-4 border border-white/10 bg-white/5",
                  isGold && "border-gold/30 text-gold shadow-gold/20"
                )}>
                  <plan.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-4xl font-black">{plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <div className="space-y-4 flex-1">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 text-sm">
                    <Check className={cn("w-4 h-4 mt-0.5 shrink-0", isGold ? "text-gold" : "text-green-400")} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                onClick={() => updateSubscription(plan.name as any)}
                disabled={isCurrent}
                className={cn(
                  "w-full mt-8 font-black uppercase tracking-widest transition-all duration-300",
                  isCurrent 
                    ? "bg-white/10 text-white cursor-default" 
                    : isGold 
                      ? "bg-gold hover:bg-gold/90 text-black shadow-gold" 
                      : "bg-white text-black hover:bg-white/90"
                )}
              >
                {isCurrent ? "Active Plan" : plan.cta}
              </Button>
            </motion.div>
          );
        })}
      </div>

      {/* Trust Badges */}
      <div className="glass p-8 rounded-3xl border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 opacity-60">
        <div className="flex flex-col items-center md:items-start gap-2">
          <h4 className="font-bold flex items-center gap-2">
            <Shield className="w-5 h-5 text-gold" /> Secure Payment Processing
          </h4>
          <p className="text-xs text-muted-foreground">Encrypted by Stripe & PayPal. Recurring billing cancel anytime.</p>
        </div>
        <div className="flex items-center gap-6">
          {/* Mock payment icons */}
          <div className="h-8 w-12 bg-white/10 rounded flex items-center justify-center font-bold text-[10px]">VISA</div>
          <div className="h-8 w-12 bg-white/10 rounded flex items-center justify-center font-bold text-[10px]">PAYPAL</div>
          <div className="h-8 w-12 bg-white/10 rounded flex items-center justify-center font-bold text-[10px]">STRIPE</div>
          <div className="h-8 w-12 bg-white/10 rounded flex items-center justify-center font-bold text-[10px]">BTC</div>
        </div>
      </div>
    </div>
  );
}