import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Sparkles, TrendingUp, AlertCircle } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";

export const Route = createFileRoute("/predict")({
  head: () => ({
    meta: [
      { title: "AI Predictions — BrainDuel" },
      { name: "description", content: "Topic probability maps trained on 15 years of WAEC exam data." },
    ],
  }),
  component: Predict,
});

const subjects = [
  { name: "Chemistry", topic: "Organic Bonding", prob: 92, gradient: "gradient-peach" },
  { name: "Biology", topic: "Cell Division", prob: 88, gradient: "gradient-mint" },
  { name: "Physics", topic: "Wave Motion", prob: 74, gradient: "gradient-lilac" },
  { name: "Maths", topic: "Calculus", prob: 65, gradient: "gradient-sky" },
  { name: "English", topic: "Comprehension", prob: 58, gradient: "gradient-butter" },
];

function Predict() {
  return (
    <AppShell>
      <PageTransition>
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-6 pt-12 pb-6"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-lilac/20 px-3 py-1">
          <Sparkles className="size-3.5 text-royal" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-royal">AI Prophecy</span>
        </div>
        <h1 className="mt-3 text-[2rem] font-semibold leading-[1.05] tracking-tight">
          What's coming in<br />WAEC 2026
        </h1>
        <p className="mt-2 max-w-[34ch] text-sm text-muted-foreground">
          Trained on 15 years of exam data. Updated nightly.
        </p>
      </motion.header>

      {/* Heatmap card */}
      <section className="px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-black/5"
        >
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-semibold">Topic probability</h3>
            <span className="text-xs text-muted-foreground">May 2026</span>
          </div>
          <div className="space-y-4">
            {subjects.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.08 }}
              >
                <div className="mb-1.5 flex items-baseline justify-between">
                  <div>
                    <span className="text-sm font-semibold">{s.name}</span>
                    <span className="ml-2 text-xs text-muted-foreground">· {s.topic}</span>
                  </div>
                  <span className="text-sm font-bold tabular-nums">{s.prob}%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-canvas">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${s.prob}%` }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-full rounded-full ${s.gradient}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Alerts */}
      <section className="space-y-3 px-6 pt-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex items-start gap-3 rounded-[28px] gradient-peach p-5 text-white shadow-soft"
        >
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/25 backdrop-blur">
            <AlertCircle className="size-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider opacity-90">High volatility</p>
            <p className="mt-1 text-sm font-medium leading-snug">
              Organic Chemistry classification jumped to 92% for Paper 2. Focus your last 2 weeks here.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex items-start gap-3 rounded-[28px] gradient-mint p-5 text-white shadow-soft"
        >
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/25 backdrop-blur">
            <TrendingUp className="size-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider opacity-90">Pattern locked in</p>
            <p className="mt-1 text-sm font-medium leading-snug">
              Photosynthesis has appeared in 13 of last 15 papers. Bank the marks.
            </p>
          </div>
        </motion.div>
      </section>
      </PageTransition>
    </AppShell>
  );
}
