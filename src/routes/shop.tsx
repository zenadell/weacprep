import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ArrowLeft, Coins, Gem } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";
import { useGame } from "@/lib/game-store";
import { popBurst } from "@/lib/confetti";

export const Route = createFileRoute("/shop")({
  head: () => ({ meta: [{ title: "Power Shop — BrainDuel" }] }),
  component: Shop,
});

const bundles = [
  { id: "b1", name: "Starter Pack", desc: "500 coins + 5 gems", emoji: "🎁", price: "₦500", gradient: "gradient-peach" },
  { id: "b2", name: "Pro Pack", desc: "2,500 coins + 30 gems", emoji: "💼", price: "₦1,500", gradient: "gradient-lilac" },
  { id: "b3", name: "Mega Vault", desc: "8,000 coins + 100 gems", emoji: "🏛️", price: "₦4,000", gradient: "gradient-mint" },
];

function Shop() {
  const { coins, gems, powerups, buyPowerUp } = useGame();
  const [toast, setToast] = useState<string | null>(null);
  const [denied, setDenied] = useState<string | null>(null);

  function buy(id: string, name: string) {
    const ok = buyPowerUp(id);
    if (ok) {
      setToast(`Got ${name}`);
      popBurst(0.5, 0.3);
      setTimeout(() => setToast(null), 1600);
    } else {
      setDenied(id);
      setTimeout(() => setDenied(null), 600);
    }
  }

  return (
    <AppShell>
      <PageTransition>
        <header className="flex items-center justify-between px-6 pt-12 pb-4">
          <Link to="/" className="grid size-10 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-black/5 active:scale-95">
            <ArrowLeft className="size-4" />
          </Link>
          <p className="text-sm font-semibold text-muted-foreground">Power shop</p>
          <div className="flex gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[11px] font-bold shadow-soft ring-1 ring-black/5">
              <Coins className="size-3 text-sand" /> {coins.toLocaleString()}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[11px] font-bold shadow-soft ring-1 ring-black/5">
              <Gem className="size-3 text-royal" /> {gems}
            </span>
          </div>
        </header>

        <div className="px-6 pb-4">
          <h1 className="text-[1.9rem] font-semibold leading-tight">Get the edge</h1>
          <p className="text-sm text-muted-foreground">Power-ups stack across duels & exams</p>
        </div>

        <section className="px-6 pt-2">
          <h3 className="mb-3 px-1 text-sm font-semibold text-muted-foreground">Power-ups</h3>
          <div className="grid grid-cols-2 gap-3">
            {powerups.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * i }}
                animate-x={denied === p.id ? "shake" : undefined}
                className="relative overflow-hidden rounded-3xl bg-white p-4 shadow-soft ring-1 ring-black/5"
              >
                <motion.div
                  animate={denied === p.id ? { x: [-6, 6, -4, 4, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  <div className="flex items-start justify-between">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 8 }}
                      className="grid size-12 place-items-center rounded-2xl bg-canvas text-3xl"
                    >
                      {p.emoji}
                    </motion.div>
                    {p.owned > 0 && (
                      <span className="rounded-full bg-mint/30 px-2 py-0.5 text-[10px] font-bold text-teal">
                        ×{p.owned}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm font-semibold">{p.name}</p>
                  <p className="text-[11px] text-muted-foreground">{p.desc}</p>
                  <motion.button
                    whileTap={{ scale: 0.94 }}
                    onClick={() => buy(p.id, p.name)}
                    className="mt-3 flex w-full items-center justify-center gap-1 rounded-full bg-ink py-2 text-xs font-bold text-white"
                  >
                    {p.currency === "coins" ? (
                      <Coins className="size-3 text-sand" />
                    ) : (
                      <Gem className="size-3 text-lilac" />
                    )}
                    {p.price}
                  </motion.button>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="px-6 pt-8 pb-32">
          <h3 className="mb-3 px-1 text-sm font-semibold text-muted-foreground">Bundles</h3>
          <div className="space-y-3">
            {bundles.map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-4 overflow-hidden rounded-3xl ${b.gradient} p-4 text-white shadow-soft ring-1 ring-black/5`}
              >
                <div className="grid size-14 place-items-center rounded-2xl bg-white/25 text-3xl backdrop-blur">
                  {b.emoji}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{b.name}</p>
                  <p className="text-[11px] opacity-85">{b.desc}</p>
                </div>
                <button className="rounded-full bg-white px-4 py-2 text-xs font-bold text-ink">
                  {b.price}
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              className="fixed bottom-28 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white shadow-pop"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </PageTransition>
    </AppShell>
  );
}
