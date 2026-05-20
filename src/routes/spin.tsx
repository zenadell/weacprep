import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useAnimation } from "motion/react";
import { useState } from "react";
import { ArrowLeft, Sparkles } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";
import { useGame } from "@/lib/game-store";
import { popBurst } from "@/lib/confetti";

export const Route = createFileRoute("/spin")({
  head: () => ({ meta: [{ title: "Daily Spin — BrainDuel" }] }),
  component: Spin,
});

type Reward = { label: string; kind: "xp" | "coins" | "gems"; amount: number; color: string };

const rewards: Reward[] = [
  { label: "+50 XP", kind: "xp", amount: 50, color: "var(--peach)" },
  { label: "+100", kind: "coins", amount: 100, color: "var(--sand)" },
  { label: "+5 💎", kind: "gems", amount: 5, color: "var(--royal)" },
  { label: "+200 XP", kind: "xp", amount: 200, color: "var(--mint)" },
  { label: "+250", kind: "coins", amount: 250, color: "var(--coral)" },
  { label: "+1 💎", kind: "gems", amount: 1, color: "var(--lilac)" },
  { label: "+500", kind: "coins", amount: 500, color: "var(--teal)" },
  { label: "JACKPOT", kind: "gems", amount: 25, color: "var(--coral)" },
];

function Spin() {
  const { spinAvailableAt, claimSpin } = useGame();
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<Reward | null>(null);
  const controls = useAnimation();
  const ready = Date.now() >= spinAvailableAt;

  const slice = 360 / rewards.length;

  async function spin() {
    if (spinning || !ready) return;
    setSpinning(true);
    setResult(null);
    const idx = Math.floor(Math.random() * rewards.length);
    const final = 360 * 6 + (360 - idx * slice - slice / 2);
    await controls.start({ rotate: final, transition: { duration: 4.2, ease: [0.17, 0.67, 0.21, 0.99] } });
    const r = rewards[idx];
    setResult(r);
    claimSpin({ kind: r.kind, amount: r.amount });
    popBurst(0.5, 0.45);
    setSpinning(false);
  }

  return (
    <AppShell>
      <PageTransition>
        <header className="flex items-center justify-between px-6 pt-12 pb-4">
          <Link to="/" className="grid size-10 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-black/5 active:scale-95">
            <ArrowLeft className="size-4" />
          </Link>
          <p className="text-sm font-semibold text-muted-foreground">Daily spin</p>
          <div className="size-10" />
        </header>

        <div className="px-6 pt-2 text-center">
          <h1 className="text-[2rem] font-semibold leading-tight">Spin to win</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {ready ? "One free spin every day" : "Next spin tomorrow"}
          </p>
        </div>

        <div className="relative mx-auto mt-8 grid aspect-square w-[88%] max-w-sm place-items-center">
          <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1">
            <div className="size-0 border-x-[14px] border-t-[24px] border-x-transparent border-t-ink drop-shadow" />
          </div>

          <motion.div
            animate={controls}
            className="relative aspect-square w-full rounded-full shadow-pop ring-8 ring-white"
            style={{
              background: `conic-gradient(${rewards
                .map((r, i) => `${r.color} ${i * slice}deg ${(i + 1) * slice}deg`)
                .join(",")})`,
            }}
          >
            {rewards.map((r, i) => {
              const angle = i * slice + slice / 2;
              return (
                <div
                  key={i}
                  className="absolute left-1/2 top-1/2 origin-left text-white"
                  style={{
                    transform: `rotate(${angle}deg) translateX(28%)`,
                  }}
                >
                  <span className="block -translate-y-1/2 text-xs font-bold drop-shadow">
                    {r.label}
                  </span>
                </div>
              );
            })}
            <div className="absolute inset-[18%] grid place-items-center rounded-full bg-white shadow-pop">
              <Sparkles className="size-6 text-coral" />
            </div>
          </motion.div>
        </div>

        <div className="px-6 pt-8">
          <motion.button
            whileTap={{ scale: 0.96 }}
            disabled={spinning || !ready}
            onClick={spin}
            className="flex h-14 w-full items-center justify-center rounded-full gradient-peach text-base font-semibold text-white shadow-pop disabled:opacity-50"
          >
            {spinning ? "Spinning…" : ready ? "Spin now · Free" : "Come back tomorrow"}
          </motion.button>

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-2xl bg-white p-4 text-center shadow-soft ring-1 ring-black/5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">You won</p>
              <p className="mt-1 text-2xl font-bold">{result.label}</p>
            </motion.div>
          )}
        </div>
      </PageTransition>
    </AppShell>
  );
}
