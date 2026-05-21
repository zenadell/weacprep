import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowLeft, Share2 } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";
import RoastCard from "@/components/RoastCard";
import { celebrate } from "@/lib/confetti";
import swords from "@/assets/swords.png";

export const Route = createFileRoute("/duel")({
  head: () => ({
    meta: [
      { title: "Live Duel — BrainDuel" },
      { name: "description", content: "60-second 1v1 exam sprint. Win XP, climb the school leaderboard." },
    ],
  }),
  component: DuelPage,
});

type Phase = "matching" | "playing" | "result";

const question = {
  text: "A composite fruit is formed from",
  options: [
    "A single flower with one carpel",
    "An inflorescence",
    "A single flower with many carpels",
    "A fleshy receptacle",
  ],
  correct: 1,
};

function DuelPage() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>("matching");
  const [time, setTime] = useState(60);
  const [selected, setSelected] = useState<number | null>(null);
  const [myScore, setMyScore] = useState(0);
  const [oppScore, setOppScore] = useState(0);

  useEffect(() => {
    if (phase === "matching") {
      const t = setTimeout(() => setPhase("playing"), 2800);
      return () => clearTimeout(t);
    }
    if (phase === "playing") {
      const t = setInterval(() => {
        setTime((s) => {
          if (s <= 1) {
            clearInterval(t);
            setPhase("result");
            return 0;
          }
          return s - 1;
        });
        if (Math.random() > 0.7) setOppScore((s) => Math.min(s + 1, 8));
      }, 1000);
      return () => clearInterval(t);
    }
  }, [phase]);

  return (
    <AppShell>
      <PageTransition>
      <div className="flex items-center justify-between px-6 pt-12 pb-4">
        <button
          onClick={() => navigate({ to: "/" })}
          className="grid size-11 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-black/5"
        >
          <ArrowLeft className="size-5" strokeWidth={2.4} />
        </button>
        <span className="text-sm font-semibold text-muted-foreground">
          {phase === "playing" ? "Round 3 of 5" : phase === "result" ? "Match complete" : "Finding opponent"}
        </span>
        <button className="grid size-11 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-black/5">
          <Share2 className="size-5" strokeWidth={2.4} />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {phase === "matching" && <Matchmaking key="m" />}
        {phase === "playing" && (
          <Playing
            key="p"
            time={time}
            selected={selected}
            setSelected={(i) => {
              setSelected(i);
              if (i === question.correct) setMyScore((s) => s + 2);
            }}
            myScore={myScore}
            oppScore={oppScore}
          />
        )}
        {phase === "result" && <Result key="r" myScore={myScore} oppScore={oppScore} onShare={() => navigate({ to: "/" })} />}
      </AnimatePresence>
      </PageTransition>
    </AppShell>
  );
}

function Matchmaking() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-1 flex-col items-center justify-center px-6 pt-12"
    >
      <div className="relative grid size-44 place-items-center">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-full border-2 border-coral"
            animate={{ scale: [1, 1.8, 1.8], opacity: [0.6, 0, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.6 }}
          />
        ))}
        <motion.div
          className="grid size-32 place-items-center rounded-full gradient-peach shadow-pop"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <motion.img
            src={swords}
            alt=""
            className="size-20 object-contain drop-shadow-xl"
            animate={{ rotate: [0, -360] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </div>
      <h2 className="mt-10 text-[1.75rem] font-semibold leading-tight">Searching arena…</h2>
      <p className="mt-2 max-w-[26ch] text-center text-sm text-muted-foreground">
        Locating a Biology master at your skill level
      </p>
      <div className="mt-8 flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="size-2 rounded-full bg-ink"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function Playing({
  time, selected, setSelected, myScore, oppScore,
}: {
  time: number;
  selected: number | null;
  setSelected: (i: number) => void;
  myScore: number;
  oppScore: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="px-6"
    >
      {/* VS scoreboard */}
      <div className="mb-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-[28px] bg-white p-4 shadow-soft ring-1 ring-black/5">
        <Side name="You" score={myScore} gradient="gradient-peach" />
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Time</span>
          <motion.div
            key={time}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className={`text-2xl font-bold tabular-nums ${time < 10 ? "text-coral" : "text-ink"}`}
          >
            {String(time).padStart(2, "0")}
          </motion.div>
        </div>
        <Side name="Chad_12X" score={oppScore} gradient="gradient-lilac" align="right" />
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-mint/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal">
            Biology · WAEC 2024
          </span>
        </div>
        <h2 className="text-[1.65rem] font-semibold leading-tight text-balance">{question.text}</h2>

        <div className="space-y-3">
          {question.options.map((opt, i) => {
            const isSelected = selected === i;
            const isCorrect = selected !== null && i === question.correct;
            const isWrong = isSelected && i !== question.correct;
            return (
              <motion.button
                key={i}
                onClick={() => selected === null && setSelected(i)}
                whileTap={{ scale: 0.97 }}
                className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition-colors ${
                  isCorrect ? "border-teal bg-mint/20" :
                  isWrong ? "border-coral bg-coral/10" :
                  isSelected ? "border-ink bg-white" :
                  "border-transparent bg-white shadow-soft"
                }`}
              >
                <div className={`grid size-10 shrink-0 place-items-center rounded-xl text-sm font-bold ${
                  isCorrect ? "bg-teal text-white" :
                  isWrong ? "bg-coral text-white" :
                  "bg-canvas text-ink"
                }`}>
                  {String.fromCharCode(65 + i)}
                </div>
                <span className="text-[0.95rem] font-medium text-ink">{opt}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}

function Side({ name, score, gradient, align = "left" }: { name: string; score: number; gradient: string; align?: "left" | "right" }) {
  return (
    <div className={`flex items-center gap-3 ${align === "right" ? "flex-row-reverse text-right" : ""}`}>
      <div className={`size-12 rounded-2xl ${gradient} ring-1 ring-black/5`} />
      <div>
        <p className="text-xs text-muted-foreground">{name}</p>
        <p className="text-xl font-bold tabular-nums text-ink">{score}</p>
      </div>
    </div>
  );
}

function Result({ myScore, oppScore, onShare }: { myScore: number; oppScore: number; onShare: () => void }) {
  const won = myScore >= oppScore;
  useEffect(() => { if (won) celebrate(); }, [won]);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className="px-6 pt-8 text-center"
    >
      <div className={`relative mx-auto grid size-44 place-items-center rounded-full ${won ? "gradient-mint" : "gradient-rose"} shadow-pop`}>
        <motion.img
          src={swords}
          alt=""
          className="size-24 drop-shadow-xl"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
      <h2 className="mt-8 text-3xl font-semibold">{won ? "Victory!" : "So close."}</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {won ? "+24 XP · Streak extended" : "Try again — your streak is safe"}
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="rounded-3xl bg-white p-5 text-left shadow-soft ring-1 ring-black/5">
          <p className="text-xs text-muted-foreground">You</p>
          <p className="text-3xl font-bold text-ink">{myScore}</p>
        </div>
        <div className="rounded-3xl bg-white p-5 text-left shadow-soft ring-1 ring-black/5">
          <p className="text-xs text-muted-foreground">Chad_12X</p>
          <p className="text-3xl font-bold text-ink">{oppScore}</p>
        </div>
      </div>

      <button
        onClick={onShare}
        className="mt-8 inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-ink text-base font-semibold text-white shadow-pop active:scale-[0.98]"
      >
        <Zap className="size-5" /> Share replay
      </button>
    </motion.div>
  );
}
