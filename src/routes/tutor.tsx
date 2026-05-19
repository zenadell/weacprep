import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Send, Sparkles } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";

export const Route = createFileRoute("/tutor")({
  head: () => ({ meta: [{ title: "AI Tutor — BrainDuel" }] }),
  component: Tutor,
});

type Msg = { id: number; role: "ai" | "me"; text: string };

const seed: Msg[] = [
  { id: 1, role: "ai", text: "Hey Ayo 👋 I'm Nova, your WAEC tutor. What should we crack today?" },
];

const suggestions = [
  "Explain photosynthesis like I'm 12",
  "Solve: 2x² + 5x − 3 = 0",
  "What's likely in Chemistry 2026?",
];

const responses: Record<string, string> = {
  default: "Great question. Let me break it down step by step — this is exactly the kind of pattern WAEC examiners love to test.",
  photosynthesis: "Picture a leaf as a tiny solar factory. Chlorophyll catches sunlight → splits water → grabs CO₂ from the air → builds glucose (food) and releases oxygen. Formula: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Light + water + air = food + the oxygen you're breathing right now.",
  solve: "Factor it: 2x² + 5x − 3 = (2x − 1)(x + 3) = 0. So x = ½ or x = −3. ✅",
  chemistry: "Based on 15 years of pattern data: Organic Bonding (92%), Electrochemistry (78%), Mole concept (74%). I'd spend 60% of your last 2 weeks on Organic.",
};

function reply(prompt: string): string {
  const p = prompt.toLowerCase();
  if (p.includes("photo")) return responses.photosynthesis;
  if (p.includes("solve") || p.includes("=")) return responses.solve;
  if (p.includes("chem") || p.includes("predict")) return responses.chemistry;
  return responses.default;
}

function Tutor() {
  const navigate = useNavigate();
  const [msgs, setMsgs] = useState<Msg[]>(seed);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 9999, behavior: "smooth" });
  }, [msgs, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const myId = Date.now();
    setMsgs((m) => [...m, { id: myId, role: "me", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { id: myId + 1, role: "ai", text: reply(text) }]);
    }, 1100);
  };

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
          <div className="flex items-center gap-2">
            <motion.div
              className="size-9 rounded-full gradient-lilac shadow-soft"
              animate={{ scale: [1, 1.08, 1], rotate: [0, 360] }}
              transition={{ scale: { duration: 2, repeat: Infinity }, rotate: { duration: 12, repeat: Infinity, ease: "linear" } }}
            />
            <div>
              <p className="text-sm font-semibold leading-none">Nova</p>
              <p className="text-[10px] text-muted-foreground">AI tutor · online</p>
            </div>
          </div>
          <div className="size-11" />
        </div>

        <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-6 pb-6">
          <AnimatePresence initial={false}>
            {msgs.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                className={`flex ${m.role === "me" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-3xl px-4 py-3 text-[0.95rem] leading-snug shadow-soft ring-1 ring-black/5 ${
                    m.role === "me" ? "gradient-peach text-white" : "bg-white text-ink"
                  }`}
                >
                  {m.text}
                </div>
              </motion.div>
            ))}
            {typing && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex justify-start"
              >
                <div className="flex items-center gap-1.5 rounded-3xl bg-white px-5 py-4 shadow-soft ring-1 ring-black/5">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="size-2 rounded-full bg-royal"
                      animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-3 px-6 pb-32">
          {msgs.length <= 1 && (
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <motion.button
                  key={s}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => send(s)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-medium ring-1 ring-black/5 shadow-soft"
                >
                  <Sparkles className="size-3 text-royal" />
                  {s}
                </motion.button>
              ))}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 rounded-2xl bg-white p-2 shadow-pop ring-1 ring-black/5"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Nova anything…"
              className="flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground"
            />
            <motion.button
              type="submit"
              whileTap={{ scale: 0.9 }}
              className="grid size-10 place-items-center rounded-xl bg-ink text-white"
            >
              <Send className="size-4" />
            </motion.button>
          </form>
        </div>
      </PageTransition>
    </AppShell>
  );
}
