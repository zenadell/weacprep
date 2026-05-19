import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Settings, History, Shield, GraduationCap, ChevronRight } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — BrainDuel" },
      { name: "description", content: "Your stats, your school, your settings." },
    ],
  }),
  component: Profile,
});

const stats = [
  { label: "Streak", value: "14d", gradient: "gradient-peach" },
  { label: "XP", value: "8.4k", gradient: "gradient-mint" },
  { label: "Rank", value: "#12", gradient: "gradient-lilac" },
];

const schools = [
  { rank: 1, name: "Loyola Jesuit, Abuja", xp: "12.4k", mine: false },
  { rank: 2, name: "Achimota School, Accra", xp: "11.2k", mine: false },
  { rank: 3, name: "King's College, Lagos", xp: "9.8k", mine: true },
  { rank: 4, name: "Queen's College, Lagos", xp: "9.1k", mine: false },
];

function Profile() {
  const navigate = useNavigate();
  const rows = [
    { icon: GraduationCap, label: "My school", value: "King's College", to: "/profile" as const },
    { icon: History, label: "Match history", value: "47 duels", to: "/history" as const },
    { icon: Settings, label: "Preferences", to: "/settings" as const },
    { icon: Shield, label: "Privacy & data", to: "/settings" as const },
  ];

  return (
    <AppShell>
      <PageTransition>
        <motion.section
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-6 pt-12 pb-6 text-center"
        >
          <motion.div
            whileTap={{ scale: 0.95 }}
            className="mx-auto size-24 rounded-full gradient-peach p-1 shadow-pop"
          >
            <div className="grid h-full w-full place-items-center rounded-full bg-white text-3xl font-semibold">
              A
            </div>
          </motion.div>
          <h2 className="mt-4 text-2xl font-semibold">Ayo Bakare</h2>
          <p className="text-sm text-muted-foreground">King's College · Lagos</p>
        </motion.section>

        <section className="grid grid-cols-3 gap-3 px-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className={`rounded-2xl ${s.gradient} p-4 text-white shadow-soft ring-1 ring-black/5`}
            >
              <p className="text-xs font-medium uppercase tracking-wider opacity-80">{s.label}</p>
              <p className="mt-1 text-2xl font-bold">{s.value}</p>
            </motion.div>
          ))}
        </section>

        <section className="px-6 pt-8">
          <h3 className="mb-3 px-1 text-sm font-semibold text-muted-foreground">School leaderboard</h3>
          <div className="overflow-hidden rounded-[28px] bg-white shadow-soft ring-1 ring-black/5">
            {schools.map((s, i) => (
              <motion.div
                key={s.rank}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.06 }}
                className={`flex items-center gap-4 p-4 ${i !== schools.length - 1 ? "border-b border-canvas" : ""} ${s.mine ? "bg-peach/10" : ""}`}
              >
                <span className={`w-6 text-sm font-bold ${s.rank === 1 ? "text-coral" : "text-muted-foreground"}`}>
                  {String(s.rank).padStart(2, "0")}
                </span>
                <span className="flex-1 text-sm font-medium">{s.name}</span>
                {s.mine && <span className="rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold text-white">YOU</span>}
                <span className="text-sm font-semibold tabular-nums">{s.xp}</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="space-y-2 px-6 pt-8 pb-12">
          {rows.map(({ icon: Icon, label, value, to }, i) => (
            <motion.button
              key={label}
              onClick={() => navigate({ to })}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.05 }}
              className="flex w-full items-center gap-4 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-black/5 active:scale-[0.98]"
            >
              <div className="grid size-10 place-items-center rounded-xl bg-canvas">
                <Icon className="size-5 text-ink" strokeWidth={2.2} />
              </div>
              <span className="flex-1 text-left text-sm font-semibold">{label}</span>
              {value && <span className="text-sm text-muted-foreground">{value}</span>}
              <ChevronRight className="size-4 text-muted-foreground" />
            </motion.button>
          ))}
        </section>
      </PageTransition>
    </AppShell>
  );
}
