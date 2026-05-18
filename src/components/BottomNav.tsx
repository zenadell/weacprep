import { Link, useLocation } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Home, Swords, Sparkles, Layers, User } from "lucide-react";

const items = [
  { to: "/", label: "Home", icon: Home, color: "var(--peach)" },
  { to: "/duel", label: "Duel", icon: Swords, color: "var(--coral)" },
  { to: "/predict", label: "Predict", icon: Sparkles, color: "var(--royal)" },
  { to: "/vault", label: "Vault", icon: Layers, color: "var(--teal)" },
  { to: "/profile", label: "Me", icon: User, color: "var(--sand)" },
] as const;

export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav className="pointer-events-none fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4">
      <div className="pointer-events-auto flex items-center gap-1 rounded-[28px] border border-black/5 bg-white/85 p-2 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.18)] backdrop-blur-xl">
        {items.map(({ to, label, icon: Icon, color }) => {
          const active = pathname === to;
          return (
            <Link key={to} to={to} className="relative">
              <motion.div
                className="relative flex items-center gap-2 rounded-2xl px-3 py-2"
                whileTap={{ scale: 0.92 }}
              >
                {active && (
                  <motion.div
                    layoutId="navPill"
                    className="absolute inset-0 rounded-2xl"
                    style={{ background: `color-mix(in oklab, ${color} 18%, transparent)` }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <div className="relative flex size-9 items-center justify-center">
                  <Icon
                    className="size-5"
                    style={{ color: active ? color : "var(--muted-foreground)" }}
                    strokeWidth={2.4}
                  />
                </div>
                {active && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    exit={{ opacity: 0, width: 0 }}
                    className="relative pr-2 text-sm font-semibold"
                    style={{ color }}
                  >
                    {label}
                  </motion.span>
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
