import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowLeft, Trophy, Users, Coins, Gem, Crown, Zap } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";

export const Route = createFileRoute("/tournament")({
  head: () => ({
    meta: [
      { title: "7PM Tournament — BrainDuel" },
      { name: "description", content: "Nightly bracket tournament. Champion takes the throne." },
    ],
  }),
  component: TournamentPage,
});

function nextSevenPM() {
  const now = new Date();
  const target = new Date(now);
  target.setHours(19, 0, 0, 0);
  if (now.getTime() >= target.getTime()) target.setDate(target.getDate() + 1);
  return target.getTime();
}

function TournamentPage() {
  const navigate = useNavigate();
  const [now, setNow] = useState<number | null>(null);
  const [registered, setRegistered] = useState(false);
  const [targetTs, setTargetTs] = useState<number>(0);

  useEffect(() => {
    setTargetTs(nextSevenPM());
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const diff = Math.max(0, targetTs - (now ?? targetTs));
  const h = Math.floor(diff / 3.6e6);
  const m = Math.floor((diff % 3.6e6) / 6e4);
  const s = Math.floor((diff % 6e4) / 1000);

  const players = 2847;
  const prizePool = 12500;

  return (
    <AppShell>
      <PageTransition>
        <div className="flex items-center justify-between px-6 pt-12 pb-4">
          <button
            onClick={() => navigate({ to: "/" })}
            className="grid size-11 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-black/5 active:scale-95"
          >
            <ArrowLeft className="size-5" strokeWidth={2.4} />
          </button>
          <span className="text-sm font-semibold text-muted-foreground">Nightly Bracket</span>
          <div className="size-11" />
        </div>

        {/* Hero countdown */}
        <section className="px-6 pb-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-[36px] gradient-lilac p-7 text-white shadow-pop ring-1 ring-black/5"
          >
            <motion.div
              className="absolute -right-16 -top-16 size-56 rounded-full bg-white/20 blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/25 px-3 py-1 backdrop-blur">
                <Crown className="size-3.5" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Season 4 · Galaxy</span>
              </div>
              <h2 className="mt-3 text-[1.65rem] font-semibold leading-tight">
                Tonight's Throne Bracket
              </h2>
              <p className="text-sm text-white/85">Doors open at 7:00 PM · 64 seats</p>

              <div className="mt-6 grid grid-cols-3 gap-2">
                {[
                  { v: h, l: "HRS" },
                  { v: m, l: "MIN" },
                  { v: s, l: "SEC" },
                ].map((u, i) => (
                  <motion.div
                    key={i}
                    className="rounded-2xl bg-ink/35 px-2 py-3 text-center backdrop-blur"
                  >
                    <motion.p
                      key={u.v}
                      initial={{ y: -8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="text-3xl font-bold tabular-nums"
                    >
                      {String(u.v).padStart(2, "0")}
                    </motion.p>
                    <p className="text-[10px] font-bold tracking-wider opacity-80">{u.l}</p>
                  </motion.div>
                ))}
              </div>

              <button
                onClick={() => setRegistered((r) => !r)}
                className={`mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl text-sm font-semibold shadow-pop active:scale-[0.98] ${
                  registered ? "bg-mint text-ink" : "bg-white text-royal"
                }`}
              >
                {registered ? "✓ You're registered" : "Reserve your seat (free)"}
                {!registered && <Zap className="size-4" />}
              </button>
            </div>
          </motion.div>
        </section>

        {/* Prize + players */}
        <section className="px-6 pb-6">
          <div className="grid grid-cols-2 gap-3">
            <Stat icon={<Trophy className="size-5 text-white" />} grad="gradient-peach" label="Prize pool" value={`${prizePool.toLocaleString()}`} sub="coins + rare card" />
            <Stat icon={<Users className="size-5 text-ink" />} grad="gradient-butter" dark label="Registered" value={players.toLocaleString()} sub="2.1k in your region" />
          </div>
        </section>

        {/* Prize breakdown */}
        <section className="px-6 pb-6">
          <h3 className="px-1 pb-3 text-base font-semibold text-ink">Champion rewards</h3>
          <div className="space-y-2">
            {[
              { rank: "🥇 1st", coins: 5000, gems: 25, extra: "Throne card + crown badge" },
              { rank: "🥈 2nd", coins: 2500, gems: 15, extra: "Champion banner" },
              { rank: "🥉 3rd", coins: 1500, gems: 10, extra: "Bronze medallion" },
              { rank: "Top 8", coins: 500, gems: 3, extra: "Featured on leaderboard" },
              { rank: "Top 32", coins: 150, gems: 1, extra: "Participation XP" },
            ].map((p, i) => (
              <motion.div
                key={p.rank}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
                className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-black/5"
              >
                <div className="w-14 text-sm font-bold text-ink">{p.rank}</div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink">{p.extra}</p>
                  <p className="text-[11px] text-muted-foreground">Auto-credited at end</p>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1 rounded-full bg-butter/40 px-2 py-1">
                    <Coins className="size-3 text-sand" /> {p.coins}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-lilac/30 px-2 py-1">
                    <Gem className="size-3 text-royal" /> {p.gems}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Format */}
        <section className="px-6 pb-10">
          <h3 className="px-1 pb-3 text-base font-semibold text-ink">How it works</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { n: 1, t: "Register", s: "Free seat" },
              { n: 2, t: "Brackets", s: "Single-elim" },
              { n: 3, t: "Crown", s: "Champion glory" },
            ].map((step) => (
              <div key={step.n} className="rounded-2xl bg-white p-4 text-center shadow-soft ring-1 ring-black/5">
                <div className="mx-auto grid size-8 place-items-center rounded-full gradient-mint text-xs font-bold text-ink">
                  {step.n}
                </div>
                <p className="mt-2 text-sm font-semibold text-ink">{step.t}</p>
                <p className="text-[11px] text-muted-foreground">{step.s}</p>
              </div>
            ))}
          </div>
        </section>

        <AnimatePresence>
          {registered && (
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="fixed inset-x-4 bottom-24 z-30 mx-auto max-w-[420px] rounded-2xl bg-ink p-3 text-white shadow-pop"
            >
              <p className="text-sm font-semibold">🔔 Reminder set for 6:55 PM</p>
              <p className="text-xs opacity-80">We'll ping you 5 minutes before doors open.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </PageTransition>
    </AppShell>
  );
}

function Stat({ icon, grad, dark, label, value, sub }: { icon: React.ReactNode; grad: string; dark?: boolean; label: string; value: string; sub: string }) {
  return (
    <div className={`rounded-3xl ${grad} p-5 shadow-soft ring-1 ring-black/5`}>
      <div className={`grid size-9 place-items-center rounded-xl ${dark ? "bg-ink/15" : "bg-white/25"} backdrop-blur`}>{icon}</div>
      <p className={`mt-3 text-[10px] font-bold uppercase tracking-wider ${dark ? "text-ink/70" : "text-white/85"}`}>{label}</p>
      <p className={`text-2xl font-bold tabular-nums ${dark ? "text-ink" : "text-white"}`}>{value}</p>
      <p className={`text-[11px] ${dark ? "text-ink/60" : "text-white/75"}`}>{sub}</p>
    </div>
  );
}
