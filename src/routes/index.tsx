import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Flame, Sparkles } from "lucide-react";
import AppShell from "@/components/AppShell";
import Header from "@/components/Header";
import SubjectCard from "@/components/SubjectCard";
import heroRings from "@/assets/hero-rings.png";
import dnaHelix from "@/assets/dna-helix.png";
import atom from "@/assets/atom.png";
import calculator from "@/assets/calculator.png";
import books from "@/assets/books.png";
import brain from "@/assets/brain.png";
import trophy from "@/assets/trophy.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BrainDuel — WAEC 2026 Prep, Made Viral" },
      { name: "description", content: "Live exam duels, AI predictions, school rivalries. The most addictive way to crush WAEC." },
      { property: "og:title", content: "BrainDuel — WAEC 2026 Prep, Made Viral" },
      { property: "og:description", content: "Live exam duels, AI predictions, school rivalries." },
    ],
  }),
  component: Home,
});

function Home() {
  const navigate = useNavigate();

  return (
    <AppShell>
      <Header />

      {/* Hero Duel */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        className="px-6 pb-6"
      >
        <motion.div
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          onClick={() => navigate({ to: "/duel" })}
          className="relative cursor-pointer overflow-hidden rounded-[36px] gradient-peach p-7 text-white shadow-pop ring-1 ring-black/5"
        >
          <div className="relative z-10 space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/25 px-3 py-1 backdrop-blur-md"
            >
              <motion.span
                className="size-2 rounded-full bg-white"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
              <span className="text-[11px] font-semibold uppercase tracking-wider">Live Duel · 4.2k in arena</span>
            </motion.div>
            <div className="space-y-1">
              <h2 className="max-w-[14ch] text-[1.75rem] font-semibold leading-[1.1]">
                Lagos Science vs King's College
              </h2>
              <p className="text-sm text-white/85">Biology · Chemistry · 60-second sprint</p>
            </div>
            <motion.button
              whileTap={{ scale: 0.94 }}
              className="mt-2 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-coral shadow-[0_8px_20px_-4px_rgba(0,0,0,0.2)]"
            >
              Enter Arena
              <Sparkles className="size-4" />
            </motion.button>
          </div>

          <motion.img
            src={heroRings}
            alt=""
            className="pointer-events-none absolute -right-8 -bottom-8 size-56 object-contain drop-shadow-2xl"
            animate={{ rotate: [0, 360], y: [0, -10, 0] }}
            transition={{
              rotate: { duration: 30, repeat: Infinity, ease: "linear" },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            }}
          />
        </motion.div>
      </motion.section>

      {/* Streak strip */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="px-6 pb-6"
      >
        <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-black/5">
          <div className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-butter to-sand">
            <Flame className="size-5 text-ink" strokeWidth={2.5} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-ink">14-day streak</p>
            <p className="text-xs text-muted-foreground">Top 3% in Lagos this week</p>
          </div>
          <div className="flex -space-x-2">
            {["from-mint to-teal", "from-lilac to-royal", "from-peach to-coral"].map((g, i) => (
              <div key={i} className={`size-7 rounded-full bg-gradient-to-br ${g} ring-2 ring-white`} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Subjects Bento */}
      <section className="px-6">
        <motion.h3
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="px-1 pb-4 text-xl font-semibold text-ink"
        >
          Your mastery
        </motion.h3>

        <div className="grid grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="col-span-2"
          >
            <SubjectCard
              title="Biology"
              subtitle="Genetics & Ecology"
              gradient="mint"
              percent={72}
              image={dnaHelix}
              imageAlt="DNA helix"
              large
              onClick={() => navigate({ to: "/duel" })}
            />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }}>
            <SubjectCard
              title="Maths"
              subtitle="45% mastered"
              gradient="lilac"
              image={calculator}
              imageAlt="Calculator"
            >
              <div className="space-y-2">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/25">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "45%" }}
                    transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-white"
                  />
                </div>
              </div>
            </SubjectCard>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.5 }}>
            <SubjectCard
              title="Physics"
              subtitle="38% mastered"
              gradient="butter"
              textDark
              image={atom}
              imageAlt="Atom"
            >
              <div className="space-y-2">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/15">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "38%" }}
                    transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-ink"
                  />
                </div>
              </div>
            </SubjectCard>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.5 }}>
            <SubjectCard
              title="English"
              subtitle="68% mastered"
              gradient="rose"
              image={books}
              imageAlt="Books"
            />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.5 }}>
            <SubjectCard
              title="Chemistry"
              subtitle="55% mastered"
              gradient="sky"
              image={brain}
              imageAlt="Brain"
            />
          </motion.div>
        </div>
      </section>

      {/* Achievement */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.5 }}
        className="px-6 pt-8"
      >
        <div
          onClick={() => navigate({ to: "/vault" })}
          className="flex cursor-pointer items-center gap-4 rounded-[28px] bg-white p-5 shadow-soft ring-1 ring-black/5 transition-transform active:scale-[0.98]"
        >
          <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-2xl gradient-butter ring-1 ring-black/5">
            <motion.img
              src={trophy}
              alt=""
              className="size-14 object-contain drop-shadow"
              animate={{ rotate: [-5, 5, -5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          <div className="flex-1 space-y-1">
            <h4 className="font-semibold text-ink">Weekly MVP card unlocked</h4>
            <p className="text-sm text-muted-foreground">Top 3 in Lagos Island · Tap to claim</p>
          </div>
          <span className="text-2xl">→</span>
        </div>
      </motion.section>
    </AppShell>
  );
}
