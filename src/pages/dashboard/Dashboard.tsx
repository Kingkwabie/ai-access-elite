import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Users, 
  Zap, 
  Globe, 
  ChevronRight, 
  Activity, 
  PieChart, 
  ArrowUpRight,
  ShieldAlert
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { useAuth } from "../../context/AuthContext";

const stats = [
  { label: "Daily Traffic", value: "245.8k", change: "+12.5%", icon: TrendingUp, color: "text-green-400" },
  { label: "Active Profiles", value: "1,204", change: "+5.2%", icon: Users, color: "text-blue-400" },
  { label: "Automation Tasks", value: "8,920", change: "+24.1%", icon: Zap, color: "text-gold" },
  { label: "Proxies Online", value: "98%", change: "Healthy", icon: Globe, color: "text-cyan-400" },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Welcome back, <span className="text-gradient-gold">{user?.name?.split(" ")[0]}</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            System status: <span className="text-green-400 font-medium">Optimal</span>. All automation workflows are running smoothly.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-white/10 hover:bg-white/5">
            Download Reports
          </Button>
          <Button className="bg-gold hover:bg-gold/90 text-black font-bold">
            New Workflow
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 rounded-2xl relative overflow-hidden group hover:border-gold/30 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full -z-10 transition-colors group-hover:bg-gold/5" />
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2.5 rounded-xl bg-white/5 border border-white/10 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full bg-white/5 border border-white/10 ${stat.color}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Automation Control */}
        <div className="lg:col-span-2 glass rounded-2xl overflow-hidden border-white/5">
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/2">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-gold" />
              <h3 className="font-bold">Live Traffic Monitor</h3>
            </div>
            <Button variant="ghost" size="sm" className="text-xs hover:bg-white/5">
              View Analytics <ChevronRight className="w-3 h-3 ml-1" />
            </Button>
          </div>
          <div className="p-8 h-80 flex items-center justify-center relative bg-black/40">
            {/* Mock Chart Area */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: 'url("https://storage.googleapis.com/dala-prod-public-storage/generated-images/1da401fa-cfb0-4f4b-a5fb-89ac49713725/dashboard-bg-b12387e8-1780076835179.webp")' }}
              />
            </div>
            <div className="text-center z-10">
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-gold/30 animate-pulse">
                <TrendingUp className="w-8 h-8 text-gold" />
              </div>
              <h4 className="text-lg font-bold">Real-time Visualization Active</h4>
              <p className="text-muted-foreground text-sm max-w-xs mx-auto mt-2">
                Generating advanced traffic insights using AI-driven browser profiles.
              </p>
            </div>
          </div>
        </div>

        {/* Feature Lock / VIP Status */}
        <div className="glass rounded-2xl p-6 border-white/5 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <Crown className="w-5 h-5 text-gold" />
            <h3 className="font-bold">Membership Status</h3>
          </div>
          
          <div className="flex-1 space-y-6">
            <div className="p-4 rounded-xl bg-gold/5 border border-gold/20 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Current Plan</p>
              <h2 className="text-3xl font-black text-gradient-gold mt-1">{user?.plan}</h2>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Premium Access</h4>
              {[
                { label: "Advanced SEO Tools", status: user?.plan === "Free" ? "Locked" : "Active" },
                { label: "Multi-session Automation", status: ["Pro", "VIP Elite"].includes(user?.plan as string) ? "Active" : "Locked" },
                { label: "Premium Support", status: user?.plan === "VIP Elite" ? "Active" : "Locked" },
              ].map((feature) => (
                <div key={feature.label} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{feature.label}</span>
                  {feature.status === "Locked" ? (
                    <span className="flex items-center gap-1 text-red-400">
                      <ShieldAlert className="w-3 h-3" /> Locked
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-green-400">
                      <Zap className="w-3 h-3" /> Active
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Button asChild className="w-full mt-6 bg-gold hover:bg-gold/90 text-black font-bold h-11">
            <NavLink to="/pricing">Manage Subscription</NavLink>
          </Button>
        </div>
      </div>
    </div>
  );
}

import { Crown } from "lucide-react";
import { NavLink } from "react-router-dom";