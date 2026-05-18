import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import AppShell from "@/components/AppShell";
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

const cards = [
  { name: "Molecular Architect", subj: "Biology", rarity: "Legendary", img: dna, gradient: "gradient-mint", unlocked: true },
  { name: "Golden Scholar", subj: "Weekly MVP", rarity: "Mythic", img: trophy, gradient: "gradient-butter", unlocked: true, dark: true },
  { name: "Atom Whisperer", subj: "Physics", rarity: "Rare", img: atom, gradient: "gradient-peach", unlocked: true },
  { name: "Mind Master", subj: "Psychology", rarity: "Epic", img: brain, gradient: "gradient-rose", unlocked: true },
  { name: "Number Crusher", subj: "Maths", rarity: "Rare", img: calculator, gradient: "gradient-lilac", unlocked: false },
  { name: "Word Weaver", subj: "English", rarity: "Common", img: books, gradient: "gradient-sky", unlocked: false },
];

function Vault() {
  return (
    <AppShell>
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
          {["All", "Legendary", "Mythic", "Epic", "Rare", "Common"].map((t, i) => (
            <button
              key={t}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold ring-1 ring-black/5 ${
                i === 0 ? "bg-ink text-white" : "bg-white text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </motion.header>

      <section className="grid grid-cols-2 gap-4 px-6">
        {cards.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 20, rotateX: -10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, rotateY: 4, rotateX: -3 }}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            className="group"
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
              {/* Shine */}
              {c.unlocked && (
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              )}
            </div>
          </motion.div>
        ))}
      </section>
    </AppShell>
  );
}
