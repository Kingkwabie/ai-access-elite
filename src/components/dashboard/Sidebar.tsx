import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  Settings, 
  Globe, 
  BarChart3, 
  Cpu, 
  Users, 
  ShieldCheck, 
  Zap,
  Bot,
  Crown
} from "lucide-react";
import { cn } from "../../lib/utils";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { name: "Analytics Dashboard", icon: BarChart3, path: "/dashboard" },
  { name: "Automation Controls", icon: Zap, path: "/automation" },
  { name: "Browser Profiles", icon: Users, path: "/profiles" },
  { name: "SEO Tools", icon: Globe, path: "/seo" },
  { name: "Workflow Panel", icon: Cpu, path: "/workflows" },
  { name: "Proxy Manager", icon: ShieldCheck, path: "/proxies" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className="w-64 border-r border-white/5 bg-black/60 backdrop-blur-2xl flex flex-col z-30">
      <div className="p-6">
        <div className="flex items-center gap-3 px-2 mb-8">
          <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center border border-gold/30 glow-gold">
            <Bot className="w-6 h-6 text-gold" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gradient-gold">KingKwabie</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Traffic AI</p>
          </div>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group",
                  isActive 
                    ? "bg-gold/10 text-gold border border-gold/20" 
                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                )
              }
            >
              <item.icon className="w-4 h-4" />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6">
        <NavLink
          to="/pricing"
          className={({ isActive }) =>
            cn(
              "flex flex-col gap-3 p-4 rounded-xl border transition-all duration-300 group overflow-hidden relative",
              isActive 
                ? "bg-gold border-gold text-black" 
                : "bg-white/5 border-white/10 text-white hover:border-gold/50"
            )
          }
        >
          {({ isActive }) => (
            <>
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
              
              <div className="flex items-center gap-2">
                <Crown className={cn("w-5 h-5", isActive ? "text-black" : "text-gold")} />
                <span className="font-bold text-sm">Upgrade to VIP</span>
              </div>
              <p className={cn("text-[11px] leading-relaxed", isActive ? "text-black/80" : "text-muted-foreground")}>
                Unlock premium SEO tools and advanced automation.
              </p>
            </>
          )}
        </NavLink>

        <div className="mt-6 flex items-center gap-3 px-2">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium truncate">{user?.name}</p>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] text-muted-foreground">System Active</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}