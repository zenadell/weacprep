import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Gift, ListChecks, ShoppingBag, Trophy, Crown, Users } from "lucide-react";
import { useGame } from "@/lib/game-store";

export default function GameHub() {
  const { quests, spinAvailableAt, seasonTier, powerups } = useGame();
  const claimable = quests.filter((q) => q.progress >= q.goal).length;
  const spinReady = Date.now() >= spinAvailableAt;
  const ownedPowerups = powerups.reduce((a, p) => a + p.owned, 0);

  const items = [
    {
      to: "/tournament" as const,
      label: "7PM Throne",
      sub: "Nightly bracket · 12.5k pool",
      icon: Crown,
      gradient: "gradient-lilac",
      badge: "LIVE",
      dark: false,
    },
    {
      to: "/squad" as const,
      label: "Squad Battle",
      sub: "3v3 with your friends",
      icon: Users,
      gradient: "gradient-rose",
      badge: "NEW",
      dark: false,
    },
    {
      to: "/spin" as const,
      label: "Daily Spin",
      sub: spinReady ? "Free reward · tap to spin" : "Come back tomorrow",
      icon: Gift,
      gradient: "gradient-peach",
      badge: spinReady ? "FREE" : null,
      dark: false,
    },
    {
      to: "/quests" as const,
      label: "Quests",
      sub: claimable ? `${claimable} reward${claimable > 1 ? "s" : ""} ready` : `${quests.length} active`,
      icon: ListChecks,
      gradient: "gradient-mint",
      badge: claimable ? String(claimable) : null,
      dark: false,
    },
    {
      to: "/season" as const,
      label: "Season Pass",
      sub: `Tier ${seasonTier} · Galaxy season`,
      icon: Trophy,
      gradient: "gradient-lilac",
      badge: null,
      dark: false,
    },
    {
      to: "/shop" as const,
      label: "Power Shop",
      sub: `${ownedPowerups} owned`,
      icon: ShoppingBag,
      gradient: "gradient-butter",
      badge: null,
      dark: true,
    },
  ];

  return (
    <section className="px-6 pt-2 pb-2">
      <h3 className="px-1 pb-3 text-xl font-semibold text-ink">Play & earn</h3>
      <div className="grid grid-cols-2 gap-3">
        {items.map(({ to, label, sub, icon: Icon, gradient, badge, dark }, i) => (
          <motion.div
            key={to}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              to={to}
              className={`group relative block overflow-hidden rounded-[26px] ${gradient} p-4 shadow-soft ring-1 ring-black/5 active:scale-[0.97]`}
            >
              {badge && (
                <motion.span
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="absolute right-3 top-3 grid h-5 min-w-5 place-items-center rounded-full bg-white px-1.5 text-[10px] font-bold text-coral shadow"
                >
                  {badge}
                </motion.span>
              )}
              <div className={`grid size-10 place-items-center rounded-xl ${dark ? "bg-ink/15" : "bg-white/30"} backdrop-blur`}>
                <Icon className={`size-5 ${dark ? "text-ink" : "text-white"}`} strokeWidth={2.4} />
              </div>
              <p className={`mt-3 text-sm font-semibold ${dark ? "text-ink" : "text-white"}`}>{label}</p>
              <p className={`text-[11px] ${dark ? "text-ink/60" : "text-white/80"}`}>{sub}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
