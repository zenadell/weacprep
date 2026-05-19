import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, FileText, Download } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";

export const Route = createFileRoute("/papers")({
  head: () => ({ meta: [{ title: "Past papers — BrainDuel" }] }),
  component: Papers,
});

const years = [2024, 2023, 2022, 2021, 2020];
const subjects = ["Biology", "Maths", "Chemistry", "Physics", "English"];

function Papers() {
  const navigate = useNavigate();
  return (
    <AppShell>
      <PageTransition>
        <div className="flex items-center justify-between px-6 pt-12 pb-4">
          <button onClick={() => navigate({ to: "/" })} className="grid size-11 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-black/5 active:scale-95">
            <ArrowLeft className="size-5" strokeWidth={2.4} />
          </button>
          <h2 className="text-base font-semibold">Past papers</h2>
          <div className="size-11" />
        </div>

        <section className="space-y-6 px-6 pb-12">
          {years.map((y, yi) => (
            <motion.div
              key={y}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: yi * 0.08 }}
            >
              <h3 className="mb-3 text-xl font-semibold">WAEC {y}</h3>
              <div className="space-y-2">
                {subjects.map((s, i) => (
                  <motion.button
                    key={s}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: yi * 0.08 + i * 0.03 }}
                    className="flex w-full items-center gap-3 rounded-2xl bg-white p-3.5 shadow-soft ring-1 ring-black/5"
                  >
                    <div className="grid size-10 place-items-center rounded-xl gradient-sky text-white">
                      <FileText className="size-4" />
                    </div>
                    <span className="flex-1 text-left text-sm font-semibold">{s} · Paper 2</span>
                    <Download className="size-4 text-muted-foreground" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ))}
        </section>
      </PageTransition>
    </AppShell>
  );
}
