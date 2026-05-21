import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ArrowLeft, Users, UserPlus, Swords, Copy, Check } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";

export const Route = createFileRoute("/squad")({
  head: () => ({
    meta: [
      { title: "Squad Battles — BrainDuel" },
      { name: "description", content: "3v3 and 5v5 team duels. Bring your friends." },
    ],
  }),
  component: SquadPage,
});

const TEAM = [
  { name: "Ayo (you)", school: "Lagos Science", lvl: 7, color: "gradient-peach", ready: true },
  { name: "Tomi", school: "Lagos Science", lvl: 6, color: "gradient-mint", ready: true },
  { name: "Open slot", school: "—", lvl: 0, color: "gradient-butter", ready: false },
];

const RIVALS = [
  { name: "King's College", players: 412, win: "73%", grad: "gradient-rose" },
  { name: "Queens Academy", players: 280, win: "61%", grad: "gradient-lilac" },
  { name: "Federal Govt", players: 198, win: "58%", grad: "gradient-mint" },
  { name: "Loyola Jesuit", players: 156, win: "67%", grad: "gradient-peach" },
];

function SquadPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"3v3" | "5v5">("3v3");
  const [copied, setCopied] = useState(false);
  const code = "BRN-92K4X";

  const copyCode = async () => {
    try { await navigator.clipboard.writeText(code); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const slots = mode === "3v3" ? 3 : 5;
  const team = Array.from({ length: slots }, (_, i) => TEAM[i] ?? { name: "Open slot", school: "—", lvl: 0, color: "gradient-butter", ready: false });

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
          <span className="text-sm font-semibold text-muted-foreground">Squad Battles</span>
          <div className="size-11" />
        </div>

        {/* Mode switcher */}
        <section className="px-6 pb-5">
          <div className="relative grid grid-cols-2 gap-1 rounded-2xl bg-white p-1 shadow-soft ring-1 ring-black/5">
            {(["3v3", "5v5"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className="relative z-10 h-10 text-sm font-semibold"
              >
                {mode === m && (
                  <motion.span
                    layoutId="squadmode"
                    className="absolute inset-0 -z-10 rounded-xl gradient-peach shadow-soft"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={mode === m ? "text-white" : "text-ink"}>{m}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Squad roster */}
        <section className="px-6 pb-6">
          <h3 className="px-1 pb-3 text-base font-semibold text-ink">Your squad</h3>
          <div className="rounded-[28px] bg-white p-4 shadow-soft ring-1 ring-black/5">
            <div className="space-y-3">
              {team.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="flex items-center gap-3"
                >
                  <div className={`grid size-12 shrink-0 place-items-center rounded-2xl ${p.color} ring-1 ring-black/5`}>
                    {p.ready ? <span className="text-sm font-bold text-white">{p.name[0]}</span> : <UserPlus className="size-5 text-ink/60" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-ink">{p.name}</p>
                    <p className="text-[11px] text-muted-foreground">{p.school}{p.lvl ? ` · Lv ${p.lvl}` : ""}</p>
                  </div>
                  {p.ready ? (
                    <span className="rounded-full bg-mint/30 px-2 py-1 text-[10px] font-bold uppercase text-teal">Ready</span>
                  ) : (
                    <button className="rounded-full bg-canvas px-3 py-1 text-[11px] font-semibold text-ink active:scale-95">Invite</button>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-2xl bg-canvas p-3">
              <code className="flex-1 text-sm font-bold tracking-wider text-ink">{code}</code>
              <button onClick={copyCode} className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold text-white active:scale-95">
                {copied ? <><Check className="size-3" /> Copied</> : <><Copy className="size-3" /> Copy code</>}
              </button>
            </div>
            <p className="mt-2 px-1 text-[11px] text-muted-foreground">Share with friends to fill your squad</p>
          </div>
        </section>

        {/* Find match */}
        <section className="px-6 pb-6">
          <button
            onClick={() => navigate({ to: "/duel" })}
            className="relative flex w-full items-center gap-3 overflow-hidden rounded-[28px] gradient-peach p-5 text-white shadow-pop active:scale-[0.98]"
          >
            <motion.div
              className="absolute -right-10 -top-10 size-32 rounded-full bg-white/25 blur-2xl"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <div className="relative z-10 grid size-12 place-items-center rounded-2xl bg-white/25 backdrop-blur">
              <Swords className="size-6" strokeWidth={2.4} />
            </div>
            <div className="relative z-10 flex-1 text-left">
              <p className="text-base font-semibold">Find rival squad</p>
              <p className="text-xs text-white/85">~12s wait · shared XP pool</p>
            </div>
            <span className="relative z-10 text-2xl">→</span>
          </button>
        </section>

        {/* Rival schools */}
        <section className="px-6 pb-10">
          <h3 className="px-1 pb-3 text-base font-semibold text-ink">Challenge a rival school</h3>
          <div className="grid grid-cols-2 gap-3">
            {RIVALS.map((r, i) => (
              <motion.button
                key={r.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * i }}
                className={`group relative overflow-hidden rounded-3xl ${r.grad} p-4 text-left text-white shadow-soft ring-1 ring-black/5 active:scale-[0.97]`}
              >
                <div className="grid size-9 place-items-center rounded-xl bg-white/25 backdrop-blur">
                  <Users className="size-4" strokeWidth={2.5} />
                </div>
                <p className="mt-2 text-sm font-semibold leading-tight">{r.name}</p>
                <p className="text-[11px] opacity-85">{r.players} online · {r.win} win</p>
              </motion.button>
            ))}
          </div>
        </section>

        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              className="fixed inset-x-4 bottom-24 z-30 mx-auto max-w-[420px] rounded-2xl bg-ink/95 px-4 py-3 text-center text-sm font-semibold text-white shadow-pop backdrop-blur"
            >
              Squad code copied — paste it in WhatsApp 🚀
            </motion.div>
          )}
        </AnimatePresence>
      </PageTransition>
    </AppShell>
  );
}
