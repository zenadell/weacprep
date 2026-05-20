import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Check, Coins, Zap } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";
import { useGame } from "@/lib/game-store";
import { popBurst } from "@/lib/confetti";

export const Route = createFileRoute("/quests")({
  head: () => ({ meta: [{ title: "Quests — BrainDuel" }] }),
  component: Quests,
});

function Quests() {
  const { quests, claimQuest, progressQuest } = useGame();
  const daily = quests.filter((q) => q.type === "daily");
  const weekly = quests.filter((q) => q.type === "weekly");

  return (
    <AppShell>
      <PageTransition>
        <header className="flex items-center justify-between px-6 pt-12 pb-4">
          <Link to="/" className="grid size-10 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-black/5 active:scale-95">
            <ArrowLeft className="size-4" />
          </Link>
          <p className="text-sm font-semibold text-muted-foreground">Quests</p>
          <div className="size-10" />
        </header>

        <div className="px-6 pb-4">
          <h1 className="text-[1.9rem] font-semibold leading-tight">Today's missions</h1>
          <p className="text-sm text-muted-foreground">Finish quests · earn XP, coins & gems</p>
        </div>

        <Section title="Daily" items={daily} onClaim={(id) => { claimQuest(id); popBurst(0.5, 0.5); }} onProgress={progressQuest} />
        <Section title="Weekly" items={weekly} onClaim={(id) => { claimQuest(id); popBurst(0.5, 0.5); }} onProgress={progressQuest} accent />
        <div className="h-32" />
      </PageTransition>
    </AppShell>
  );
}

function Section({
  title, items, onClaim, onProgress, accent,
}: {
  title: string;
  items: ReturnType<typeof useGame>["quests"];
  onClaim: (id: string) => void;
  onProgress: (id: string, by?: number) => void;
  accent?: boolean;
}) {
  return (
    <section className="px-6 pt-4">
      <h3 className="mb-3 px-1 text-sm font-semibold text-muted-foreground">{title}</h3>
      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {items.map((q, i) => {
            const done = q.progress >= q.goal;
            const pct = (q.progress / q.goal) * 100;
            return (
              <motion.div
                key={q.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05 }}
                className={`relative overflow-hidden rounded-3xl p-4 shadow-soft ring-1 ring-black/5 ${accent ? "gradient-lilac text-white" : "bg-white"}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`grid size-12 shrink-0 place-items-center rounded-2xl text-2xl ${accent ? "bg-white/25" : "bg-canvas"}`}>
                    {q.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`text-sm font-semibold ${accent ? "text-white" : "text-ink"}`}>{q.title}</p>
                    <p className={`text-xs ${accent ? "text-white/80" : "text-muted-foreground"}`}>{q.desc}</p>
                    <div className="mt-2 flex items-center gap-3 text-[11px] font-semibold">
                      <span className={`inline-flex items-center gap-1 ${accent ? "text-white" : "text-coral"}`}>
                        <Zap className="size-3" /> {q.xp} XP
                      </span>
                      <span className={`inline-flex items-center gap-1 ${accent ? "text-white" : "text-ink"}`}>
                        <Coins className="size-3" /> {q.coins}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => (done ? onClaim(q.id) : onProgress(q.id, 1))}
                    className={`grid h-10 shrink-0 place-items-center rounded-full px-4 text-xs font-bold transition-all ${
                      done
                        ? "bg-ink text-white"
                        : accent
                        ? "bg-white/25 text-white"
                        : "bg-canvas text-ink"
                    }`}
                  >
                    {done ? (
                      <span className="inline-flex items-center gap-1">
                        <Check className="size-3" /> Claim
                      </span>
                    ) : (
                      "+ Track"
                    )}
                  </button>
                </div>
                <div className={`mt-3 h-1.5 overflow-hidden rounded-full ${accent ? "bg-white/25" : "bg-canvas"}`}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-full rounded-full ${accent ? "bg-white" : "bg-ink"}`}
                  />
                </div>
                <p className={`mt-1.5 text-[10px] tabular-nums ${accent ? "text-white/70" : "text-muted-foreground"}`}>
                  {q.progress}/{q.goal}
                </p>
              </motion.div>
            );
          })}
        </AnimatePresence>
        {items.length === 0 && (
          <div className="rounded-3xl bg-white p-6 text-center text-sm text-muted-foreground shadow-soft ring-1 ring-black/5">
            All quests claimed. Fresh ones drop at midnight.
          </div>
        )}
      </div>
    </section>
  );
}
