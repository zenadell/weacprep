import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { ArrowLeft, Moon, Bell, Globe, Lock, LogOut } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — BrainDuel" }] }),
  component: Settings,
});

function Toggle({ on, set }: { on: boolean; set: (v: boolean) => void }) {
  return (
    <button
      onClick={() => set(!on)}
      className={`relative h-7 w-12 rounded-full transition-colors ${on ? "bg-teal" : "bg-canvas"}`}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 600, damping: 32 }}
        className={`absolute top-0.5 size-6 rounded-full bg-white shadow ${on ? "right-0.5" : "left-0.5"}`}
      />
    </button>
  );
}

function Settings() {
  const navigate = useNavigate();
  const [dark, setDark] = useState(false);
  const [notif, setNotif] = useState(true);
  const [sound, setSound] = useState(true);

  return (
    <AppShell>
      <PageTransition>
        <div className="flex items-center justify-between px-6 pt-12 pb-4">
          <button onClick={() => navigate({ to: "/profile" })} className="grid size-11 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-black/5 active:scale-95">
            <ArrowLeft className="size-5" strokeWidth={2.4} />
          </button>
          <h2 className="text-base font-semibold">Settings</h2>
          <div className="size-11" />
        </div>

        <section className="space-y-2 px-6 pt-2 pb-12">
          {[
            { icon: Moon, label: "Dark mode", on: dark, set: setDark },
            { icon: Bell, label: "Push notifications", on: notif, set: setNotif },
            { icon: Globe, label: "Match sounds", on: sound, set: setSound },
          ].map(({ icon: Icon, label, on, set }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-black/5"
            >
              <div className="grid size-10 place-items-center rounded-xl bg-canvas">
                <Icon className="size-5 text-ink" strokeWidth={2.2} />
              </div>
              <span className="flex-1 text-sm font-semibold">{label}</span>
              <Toggle on={on} set={set} />
            </motion.div>
          ))}

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex w-full items-center gap-4 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-black/5 active:scale-[0.98]"
          >
            <div className="grid size-10 place-items-center rounded-xl bg-canvas">
              <Lock className="size-5 text-ink" strokeWidth={2.2} />
            </div>
            <span className="flex-1 text-left text-sm font-semibold">Privacy & data</span>
          </motion.button>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="flex w-full items-center gap-4 rounded-2xl gradient-rose p-4 text-white shadow-soft active:scale-[0.98]"
          >
            <div className="grid size-10 place-items-center rounded-xl bg-white/25">
              <LogOut className="size-5" strokeWidth={2.4} />
            </div>
            <span className="flex-1 text-left text-sm font-semibold">Sign out</span>
          </motion.button>
        </section>
      </PageTransition>
    </AppShell>
  );
}
