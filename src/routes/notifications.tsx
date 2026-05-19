import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, Swords, Trophy, Sparkles, Flame, Users } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Notifications — BrainDuel" }] }),
  component: Notifications,
});

const items = [
  { icon: Swords, color: "gradient-peach", title: "Chad_12X challenged you", sub: "Biology · 60-second sprint", time: "2m" },
  { icon: Trophy, color: "gradient-butter", title: "Weekly MVP card unlocked", sub: "Top 3 in Lagos Island", time: "1h", dark: true },
  { icon: Sparkles, color: "gradient-lilac", title: "Nova found a weak spot", sub: "Calculus accuracy dropped 12%", time: "3h" },
  { icon: Flame, color: "gradient-rose", title: "14-day streak — keep it alive", sub: "Play 1 duel before midnight", time: "5h" },
  { icon: Users, color: "gradient-mint", title: "King's College is rank 3", sub: "+820 XP this week", time: "1d" },
];

function Notifications() {
  const navigate = useNavigate();
  return (
    <AppShell>
      <PageTransition>
        <div className="flex items-center justify-between px-6 pt-12 pb-4">
          <button onClick={() => navigate({ to: "/" })} className="grid size-11 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-black/5 active:scale-95">
            <ArrowLeft className="size-5" strokeWidth={2.4} />
          </button>
          <h2 className="text-base font-semibold">Notifications</h2>
          <button className="text-xs font-semibold text-muted-foreground">Clear</button>
        </div>

        <section className="space-y-3 px-6 pb-12">
          {items.map((n, i) => {
            const Icon = n.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-start gap-3 rounded-3xl bg-white p-4 shadow-soft ring-1 ring-black/5"
              >
                <div className={`grid size-12 shrink-0 place-items-center rounded-2xl ${n.color}`}>
                  <Icon className={`size-5 ${n.dark ? "text-ink" : "text-white"}`} strokeWidth={2.4} />
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold leading-tight">{n.title}</p>
                    <span className="shrink-0 text-[10px] text-muted-foreground">{n.time}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">{n.sub}</p>
                </div>
              </motion.div>
            );
          })}
        </section>
      </PageTransition>
    </AppShell>
  );
}
