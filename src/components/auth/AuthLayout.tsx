import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Bot } from "lucide-react";

export default function AuthLayout({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black font-sans">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://storage.googleapis.com/dala-prod-public-storage/generated-images/1da401fa-cfb0-4f4b-a5fb-89ac49713725/auth-bg-a5ab6a57-1780076832710.webp")' }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/60 via-black/80 to-black" />

      {/* Animated Shapes */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-gold/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 -right-4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md p-8 glass-gold rounded-2xl mx-4 shadow-2xl"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-gold/10 rounded-xl flex items-center justify-center border border-gold/30 mb-4 glow-gold">
            <Bot className="w-10 h-10 text-gold" />
          </div>
          <h1 className="text-3xl font-bold text-gradient-gold text-center tracking-tight">
            KingKwabie AI
          </h1>
          <p className="text-muted-foreground text-sm mt-2">{subtitle}</p>
        </div>

        {children}
      </motion.div>
    </div>
  );
}