import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { ArrowLeft, Check, Crown, Lock } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";
import { useGame } from "@/lib/game-store";
import { popBurst } from "@/lib/confetti";

export const Route = createFileRoute("/season")({
  head: () => ({ meta: [{ title: "Season Pass — BrainDuel" }] }),
  component: Season,
});

const tiers = Array.from({ length: 30 }, (_, i) => {
  const t = i + 1;
  const rewardsFree = ["50 XP", "100 coins", "1 gem", "Hint ×2", "Spin", "200 coins", "Skip ×1", "3 gems", "500 coins", "Frame"];
  const rewardsPro = ["200 XP", "Card pack", "5 gems", "2× XP", "Card pack", "10 gems", "Mythic frame", "1000 coins", "Avatar", "Title"];
  return {
    tier: t,
    free: rewardsFree[i % rewardsFree.length],
    pro: rewardsPro[i % rewardsPro.length],
  };
});

function Season() {
  const { seasonTier, seasonXp } = useGame();
  const [claimed, setClaimed] = useState<Set<number>>(new Set());
  const [isPro, setIsPro] = useState(false);

  function claim(t: number) {
    if (t > seasonTier) return;
    setClaimed((s) => new Set(s).add(t));
    popBurst(0.5, 0.4);
  }

  const pct = (seasonXp / 500) * 100;

  return (
    <AppShell>
      <PageTransition>
        <header className="flex items-center justify-between px-6 pt-12 pb-4">
          <Link to="/" className="grid size-10 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-black/5 active:scale-95">
            <ArrowLeft className="size-4" />
          </Link>
          <p className="text-sm font-semibold text-muted-foreground">Season 03 · Galaxy</p>
          <div className="size-10" />
        </header>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mx-6 overflow-hidden rounded-[32px] gradient-lilac p-6 text-white shadow-pop"
        >
          <motion.div
            className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            style={{ background: "radial-gradient(circle, rgba(255,255,255,0.35), transparent 70%)" }}
          />
          <p className="text-[11px] font-bold uppercase tracking-widest opacity-90">Current tier</p>
          <h1 className="text-5xl font-bold tabular-nums">{seasonTier}</h1>
          <div className="mt-4 flex items-center justify-between text-[11px] font-semibold">
            <span>Tier {seasonTier}</span>
            <span className="tabular-nums opacity-90">{seasonXp}/500 XP</span>
            <span>Tier {seasonTier + 1}</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/25">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="h-full rounded-full bg-white"
            />
          </div>
          <p className="mt-3 text-xs opacity-90">Season ends in 14 days · Don't miss the Mythic card</p>
        </motion.section>

        <div className="flex items-center justify-between gap-2 px-6 pt-6">
          <div className="flex rounded-full bg-white p-1 shadow-soft ring-1 ring-black/5">
            <button
              onClick={() => setIsPro(false)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-bold ${!isPro ? "text-white" : "text-ink"}`}
            >
              {!isPro && <motion.span layoutId="seasonTab" className="absolute inset-0 rounded-full bg-ink" />}
              <span className="relative">Free</span>
            </button>
            <button
              onClick={() => setIsPro(true)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-bold ${isPro ? "text-white" : "text-ink"}`}
            >
              {isPro && <motion.span layoutId="seasonTab" className="absolute inset-0 rounded-full gradient-peach" />}
              <span className="relative inline-flex items-center gap-1">
                <Crown className="size-3" /> Pro
              </span>
            </button>
          </div>
        </div>

        <section className="space-y-2 px-6 pt-4 pb-32">
          {tiers.map((row, i) => {
            const reward = isPro ? row.pro : row.free;
            const locked = row.tier > seasonTier;
            const claimedNow = claimed.has(row.tier);
            return (
              <motion.div
                key={row.tier}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: Math.min(i * 0.025, 0.5) }}
                className={`flex items-center gap-3 rounded-2xl p-3 ring-1 ring-black/5 ${
                  locked ? "bg-canvas opacity-70" : "bg-white shadow-soft"
                }`}
              >
                <div className={`grid size-10 shrink-0 place-items-center rounded-xl text-xs font-bold ${
                  locked ? "bg-canvas text-muted-foreground" : "gradient-peach text-white"
                }`}>
                  {row.tier}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{reward}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {isPro ? "Pro reward" : "Free reward"}
                  </p>
                </div>
                <button
                  disabled={locked || claimedNow}
                  onClick={() => claim(row.tier)}
                  className={`grid h-9 shrink-0 place-items-center rounded-full px-3 text-[11px] font-bold ${
                    claimedNow
                      ? "bg-mint/30 text-teal"
                      : locked
                      ? "bg-canvas text-muted-foreground"
                      : "bg-ink text-white"
                  }`}
                >
                  {locked ? <Lock className="size-3" /> : claimedNow ? <Check className="size-3" /> : "Claim"}
                </button>
              </motion.div>
            );
          })}
        </section>
      </PageTransition>
    </AppShell>
  );
}
