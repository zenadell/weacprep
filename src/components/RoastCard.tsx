import { motion } from "motion/react";
import { Download, Share2, Sparkles } from "lucide-react";
import { useRef } from "react";

export type RoastData = {
  winnerName: string;
  loserName: string;
  winnerScore: number;
  loserScore: number;
  subject: string;
  xpGained: number;
  combo?: number;
};

const ROASTS = [
  "absolutely cooked",
  "left in the chat",
  "sent to detention",
  "ratio'd",
  "got their notes burned",
  "needs a tutor immediately",
  "study group revoked",
  "bookless behavior",
];

function pickRoast(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return ROASTS[Math.abs(h) % ROASTS.length];
}

export default function RoastCard({ data, onShare }: { data: RoastData; onShare?: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const blowout = data.winnerScore - data.loserScore;
  const roast = pickRoast(data.winnerName + data.loserName);
  const gap = blowout >= 5 ? "DEMOLISHED" : blowout >= 3 ? "OUTPLAYED" : "EDGED OUT";

  const handleShare = async () => {
    const text = `🧠 ${data.winnerName} ${gap.toLowerCase()} ${data.loserName} ${data.winnerScore}-${data.loserScore} in ${data.subject} on BrainDuel. ${data.loserName} ${roast} 💀`;
    if (navigator.share) {
      try { await navigator.share({ title: "BrainDuel Roast", text }); } catch {}
    } else if (navigator.clipboard) {
      try { await navigator.clipboard.writeText(text); } catch {}
    }
    onShare?.();
  };

  return (
    <div className="space-y-4">
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        className="relative overflow-hidden rounded-[32px] gradient-peach p-6 text-white shadow-pop ring-1 ring-black/10"
      >
        {/* glow orbs */}
        <motion.div
          className="absolute -right-10 -top-10 size-40 rounded-full bg-white/30 blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-12 -left-12 size-44 rounded-full bg-coral/40 blur-3xl"
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 5, repeat: Infinity }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur">
              <Sparkles className="size-3" /> BrainDuel · {data.subject}
            </span>
            <span className="rounded-full bg-ink/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur">
              {gap}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <div className="text-center">
              <div className="mx-auto size-14 rounded-2xl bg-white/30 ring-2 ring-white/50 backdrop-blur" />
              <p className="mt-2 truncate text-xs font-semibold opacity-90">{data.winnerName}</p>
              <motion.p
                key={data.winnerScore}
                initial={{ scale: 1.4, y: -6 }}
                animate={{ scale: 1, y: 0 }}
                className="text-4xl font-bold tabular-nums"
              >
                {data.winnerScore}
              </motion.p>
            </div>

            <motion.div
              animate={{ rotate: [-4, 4, -4] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="grid size-10 place-items-center rounded-full bg-ink/40 text-xs font-bold backdrop-blur"
            >
              VS
            </motion.div>

            <div className="text-center opacity-80">
              <div className="mx-auto size-14 rounded-2xl bg-white/15 ring-2 ring-white/25 backdrop-blur" />
              <p className="mt-2 truncate text-xs font-semibold">{data.loserName}</p>
              <p className="text-4xl font-bold tabular-nums">{data.loserScore}</p>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-ink/30 p-3 text-center backdrop-blur">
            <p className="text-[11px] font-semibold uppercase tracking-wider opacity-80">The verdict</p>
            <p className="mt-0.5 text-sm font-semibold">
              {data.loserName} {roast} 💀
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider opacity-90">
            <span>+{data.xpGained} XP</span>
            {data.combo ? <span>{data.combo}× combo</span> : null}
            <span>brainduel.app</span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleShare}
          className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-ink text-sm font-semibold text-white shadow-pop active:scale-[0.97]"
        >
          <Share2 className="size-4" /> Share roast
        </button>
        <button
          onClick={handleShare}
          className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-white text-sm font-semibold text-ink shadow-soft ring-1 ring-black/5 active:scale-[0.97]"
        >
          <Download className="size-4" /> Save card
        </button>
      </div>
    </div>
  );
}
