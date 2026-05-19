import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";

export const Route = createFileRoute("/history")({
  head: () => ({ meta: [{ title: "Match history — BrainDuel" }] }),
  component: History,
});

const matches = [
  { opp: "Chad_12X", subj: "Biology", me: 8, them: 6, won: true, when: "Today, 14:22" },
  { opp: "Tomi_99", subj: "Maths", me: 5, them: 7, won: false, when: "Today, 11:08" },
  { opp: "ZaraQ", subj: "Chemistry", me: 9, them: 4, won: true, when: "Yesterday" },
  { opp: "EmekaX", subj: "Physics", me: 6, them: 6, won: true, when: "Yesterday" },
  { opp: "Adaeze", subj: "Biology", me: 7, them: 8, won: false, when: "2 days ago" },
  { opp: "Kunle_T", subj: "English", me: 10, them: 5, won: true, when: "3 days ago" },
];

function History() {
  const navigate = useNavigate();
  const wins = matches.filter((m) => m.won).length;
  return (
    <AppShell>
      <PageTransition>
        <div className="flex items-center justify-between px-6 pt-12 pb-4">
          <button onClick={() => navigate({ to: "/profile" })} className="grid size-11 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-black/5 active:scale-95">
            <ArrowLeft className="size-5" strokeWidth={2.4} />
          </button>
          <h2 className="text-base font-semibold">Match history</h2>
          <div className="size-11" />
        </div>

        <section className="grid grid-cols-3 gap-3 px-6">
          {[
            { l: "Wins", v: wins, g: "gradient-mint" },
            { l: "Losses", v: matches.length - wins, g: "gradient-rose" },
            { l: "Win rate", v: `${Math.round((wins / matches.length) * 100)}%`, g: "gradient-lilac" },
          ].map((s) => (
            <div key={s.l} className={`rounded-2xl ${s.g} p-3 text-white shadow-soft ring-1 ring-black/5`}>
              <p className="text-[10px] font-semibold uppercase tracking-wider opacity-90">{s.l}</p>
              <p className="mt-1 text-xl font-bold">{s.v}</p>
            </div>
          ))}
        </section>

        <section className="space-y-3 px-6 py-6 pb-12">
          {matches.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-black/5"
            >
              <div className={`grid size-12 place-items-center rounded-2xl text-xs font-bold ${m.won ? "gradient-mint text-white" : "gradient-rose text-white"}`}>
                {m.won ? "W" : "L"}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">vs {m.opp}</p>
                <p className="text-xs text-muted-foreground">{m.subj} · {m.when}</p>
              </div>
              <p className="text-base font-bold tabular-nums">{m.me}<span className="mx-1 text-muted-foreground">–</span>{m.them}</p>
            </motion.div>
          ))}
        </section>
      </PageTransition>
    </AppShell>
  );
}
