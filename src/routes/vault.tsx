import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { X } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";
import { popBurst } from "@/lib/confetti";
import trophy from "@/assets/trophy.png";
import dna from "@/assets/dna-helix.png";
import atom from "@/assets/atom.png";
import brain from "@/assets/brain.png";
import calculator from "@/assets/calculator.png";
import books from "@/assets/books.png";

export const Route = createFileRoute("/vault")({
  head: () => ({
    meta: [
      { title: "Mastery Vault — BrainDuel" },
      { name: "description", content: "Your collectible mastery cards. Earn them by topping subjects." },
    ],
  }),
  component: Vault,
});

type Card = {
  name: string; subj: string; rarity: string; img: string; gradient: string;
  unlocked: boolean; dark?: boolean; lore?: string;
};

const allCards: Card[] = [
  { name: "Molecular Architect", subj: "Biology", rarity: "Legendary", img: dna, gradient: "gradient-mint", unlocked: true, lore: "Awarded for 90%+ in Genetics. 1 in 240 students hold this card." },
  { name: "Golden Scholar", subj: "Weekly MVP", rarity: "Mythic", img: trophy, gradient: "gradient-butter", unlocked: true, dark: true, lore: "Reset every Sunday. Top 1% across all schools." },
  { name: "Atom Whisperer", subj: "Physics", rarity: "Rare", img: atom, gradient: "gradient-peach", unlocked: true, lore: "Mechanics chain of 10 perfect duels." },
  { name: "Mind Master", subj: "Psychology", rarity: "Epic", img: brain, gradient: "gradient-rose", unlocked: true, lore: "30-day streak holder." },
  { name: "Number Crusher", subj: "Maths", rarity: "Rare", img: calculator, gradient: "gradient-lilac", unlocked: false },
  { name: "Word Weaver", subj: "English", rarity: "Common", img: books, gradient: "gradient-sky", unlocked: false },
];

const tiers = ["All", "Legendary", "Mythic", "Epic", "Rare", "Common"];

function Vault() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<Card | null>(null);
  const cards = filter === "All" ? allCards : allCards.filter((c) => c.rarity === filter);

  return (
    <AppShell>
      <PageTransition>
        <motion.header
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-6 pt-12 pb-6"
        >
          <p className="text-sm font-medium text-muted-foreground">Mastery vault</p>
          <h1 className="mt-1 text-[2rem] font-semibold leading-none tracking-tight">
            4 of 12 collected
          </h1>
          <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
            {tiers.map((t) => (
              <motion.button
                key={t}
                onClick={() => setFilter(t)}
                whileTap={{ scale: 0.92 }}
                className={`relative shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold ring-1 ring-black/5 transition-colors ${
                  filter === t ? "text-white" : "bg-white text-ink"
                }`}
              >
                {filter === t && (
                  <motion.span
                    layoutId="filterPill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{t}</span>
              </motion.button>
            ))}
          </div>
        </motion.header>

        <section className="grid grid-cols-2 gap-4 px-6 pb-12">
          {cards.map((c, i) => (
            <motion.button
              key={c.name}
              initial={{ opacity: 0, y: 20, rotateX: -10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, rotateY: 4, rotateX: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={(e) => {
                if (c.unlocked) {
                  const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
                  popBurst((r.left + r.width / 2) / window.innerWidth, (r.top + r.height / 2) / window.innerHeight);
                }
                setOpen(c);
              }}
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
              className="group block text-left"
            >
              <div
                className={`relative aspect-[3/4] overflow-hidden rounded-[28px] p-4 shadow-soft ring-1 ring-black/5 ${
                  c.unlocked ? c.gradient : "bg-canvas"
                } ${!c.unlocked && "opacity-60"}`}
              >
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-start justify-between">
                    <span className={`rounded-full bg-white/30 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider backdrop-blur ${c.dark ? "text-ink" : "text-white"}`}>
                      {c.rarity}
                    </span>
                    <span className={`text-[9px] font-mono ${c.dark ? "text-ink/60" : "text-white/60"}`}>
                      #{String(i + 1).padStart(4, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 items-center justify-center">
                    {c.unlocked ? (
                      <motion.img
                        src={c.img}
                        alt=""
                        className="size-24 object-contain drop-shadow-xl"
                        animate={{ y: [0, -6, 0], rotate: [-3, 3, -3] }}
                        transition={{ duration: 4 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
                      />
                    ) : (
                      <div className="text-5xl text-ink/20">?</div>
                    )}
                  </div>
                  <div>
                    <h4 className={`text-sm font-semibold leading-tight ${c.dark ? "text-ink" : "text-white"}`}>
                      {c.name}
                    </h4>
                    <p className={`text-[10px] mt-0.5 ${c.dark ? "text-ink/60" : "text-white/70"}`}>
                      {c.subj}
                    </p>
                  </div>
                </div>
                {c.unlocked && (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                )}
              </div>
            </motion.button>
          ))}
        </section>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(null)}
              className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/60 backdrop-blur-md p-6"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0, rotateY: -20 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                onClick={(e) => e.stopPropagation()}
                style={{ transformStyle: "preserve-3d" }}
                className={`relative w-full max-w-xs overflow-hidden rounded-[36px] p-6 shadow-pop ${open.unlocked ? open.gradient : "bg-canvas"}`}
              >
                <button
                  onClick={() => setOpen(null)}
                  className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-white/30 backdrop-blur"
                >
                  <X className={`size-4 ${open.dark ? "text-ink" : "text-white"}`} />
                </button>
                <div className="flex justify-center py-6">
                  {open.unlocked ? (
                    <motion.img
                      src={open.img}
                      alt=""
                      className="size-36 object-contain drop-shadow-2xl"
                      animate={{ rotate: [0, 360], y: [0, -8, 0] }}
                      transition={{
                        rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                        y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
                      }}
                    />
                  ) : (
                    <div className="text-7xl text-ink/30">?</div>
                  )}
                </div>
                <span className={`inline-block rounded-full bg-white/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur ${open.dark ? "text-ink" : "text-white"}`}>
                  {open.rarity}
                </span>
                <h3 className={`mt-2 text-xl font-semibold ${open.dark ? "text-ink" : "text-white"}`}>
                  {open.name}
                </h3>
                <p className={`mt-1 text-xs ${open.dark ? "text-ink/70" : "text-white/80"}`}>
                  {open.unlocked
                    ? open.lore ?? `Earned through mastery of ${open.subj}.`
                    : `Locked. Hit 80% mastery in ${open.subj} to unlock.`}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </PageTransition>
    </AppShell>
  );
}
