import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { useGame } from "@/lib/game-store";
import { popBurst } from "@/lib/confetti";

export default function LevelUpOverlay() {
  const { lastLevelUp, level, resetLevelUp } = useGame();

  useEffect(() => {
    if (lastLevelUp) {
      popBurst(0.5, 0.4);
      const t = setTimeout(resetLevelUp, 3500);
      return () => clearTimeout(t);
    }
  }, [lastLevelUp, resetLevelUp]);

  return (
    <AnimatePresence>
      {lastLevelUp && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetLevelUp}
          className="fixed inset-0 z-[80] grid place-items-center bg-ink/70 p-6 backdrop-blur-xl"
        >
          <motion.div
            initial={{ scale: 0.5, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="relative w-full max-w-xs overflow-hidden rounded-[36px] gradient-peach p-8 text-center text-white shadow-pop"
          >
            <motion.div
              className="pointer-events-none absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              style={{
                background:
                  "conic-gradient(from 0deg, transparent, rgba(255,255,255,0.25), transparent 40%)",
              }}
            />
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="relative mx-auto grid size-24 place-items-center rounded-full bg-white/25 backdrop-blur"
            >
              <span className="text-5xl">⚡</span>
            </motion.div>
            <p className="relative mt-4 text-xs font-bold uppercase tracking-[0.3em] opacity-90">
              Level up
            </p>
            <h2 className="relative mt-1 text-5xl font-bold tabular-nums">{level}</h2>
            <p className="relative mt-2 text-sm opacity-90">
              You unlocked new mastery cards & shop items
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
