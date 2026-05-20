import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { Bell, Coins, Gem } from "lucide-react";
import { useGame } from "@/lib/game-store";

export default function Header({ name = "Ayo Bakare", greeting = "Good morning" }: { name?: string; greeting?: string }) {
  const { level, xp, xpToNext, coins, gems } = useGame();
  const pct = Math.min(100, (xp / xpToNext) * 100);

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="px-6 pt-12 pb-6"
    >
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{greeting},</p>
          <h1 className="max-w-[14ch] text-[2rem] font-semibold leading-none tracking-tight text-ink">
            {name}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/shop" className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 shadow-soft ring-1 ring-black/5 active:scale-95">
            <Coins className="size-3.5 text-sand" strokeWidth={2.6} />
            <span className="text-xs font-bold tabular-nums">{coins.toLocaleString()}</span>
          </Link>
          <Link to="/shop" className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 shadow-soft ring-1 ring-black/5 active:scale-95">
            <Gem className="size-3.5 text-royal" strokeWidth={2.6} />
            <span className="text-xs font-bold tabular-nums">{gems}</span>
          </Link>
          <Link
            to="/notifications"
            className="relative grid size-10 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-black/5 active:scale-95"
          >
            <Bell className="size-4 text-ink" strokeWidth={2.2} />
            <span className="absolute right-2 top-2 size-2 rounded-full bg-coral ring-2 ring-white" />
          </Link>
        </div>
      </div>

      <Link to="/season" className="mt-5 block">
        <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-soft ring-1 ring-black/5 active:scale-[0.99]">
          <div className="relative grid size-11 shrink-0 place-items-center rounded-xl gradient-lilac text-white shadow-pop">
            <span className="text-sm font-bold tabular-nums">{level}</span>
            <motion.span
              className="absolute -right-1 -top-1 size-2.5 rounded-full bg-butter ring-2 ring-white"
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-xs font-semibold text-ink">Level {level}</p>
              <p className="text-[10px] tabular-nums text-muted-foreground">
                {xp}/{xpToNext} XP
              </p>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-canvas">
              <motion.div
                className="h-full rounded-full gradient-peach"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        </div>
      </Link>
    </motion.header>
  );
}
