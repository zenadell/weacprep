import { createFileRoute, useNavigate, useParams, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, Play, BookOpen, Swords, FileText, Sparkles } from "lucide-react";
import AppShell from "@/components/AppShell";
import PageTransition from "@/components/PageTransition";
import { subjects, type SubjectId } from "@/lib/subjects";

export const Route = createFileRoute("/subject/$id")({
  head: ({ params }) => {
    const s = subjects[params.id as SubjectId];
    return { meta: [{ title: `${s?.name ?? "Subject"} — BrainDuel` }] };
  },
  beforeLoad: ({ params }) => {
    if (!subjects[params.id as SubjectId]) throw notFound();
  },
  component: SubjectPage,
});

const gradientClass: Record<string, string> = {
  peach: "gradient-peach", mint: "gradient-mint", lilac: "gradient-lilac",
  butter: "gradient-butter", sky: "gradient-sky", rose: "gradient-rose",
};

function SubjectPage() {
  const { id } = useParams({ from: "/subject/$id" });
  const navigate = useNavigate();
  const subject = subjects[id as SubjectId];
  const text = subject.textDark ? "text-ink" : "text-white";
  const subText = subject.textDark ? "text-ink/70" : "text-white/85";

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
          <span className="text-sm font-semibold text-muted-foreground">Subject</span>
          <div className="size-11" />
        </div>

        {/* Hero */}
        <motion.section
          layoutId={`subject-${id}`}
          className={`relative mx-6 overflow-hidden rounded-[36px] ${gradientClass[subject.gradient]} p-7 shadow-pop ring-1 ring-black/5`}
        >
          <div className="relative z-10 space-y-3">
            <p className={`text-xs font-semibold uppercase tracking-wider ${subText}`}>
              {subject.subtitle}
            </p>
            <h1 className={`text-[2.4rem] font-semibold leading-[1] ${text}`}>{subject.name}</h1>
            <div className="flex items-center gap-3 pt-1">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/25">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${subject.mastery}%` }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className={`h-full rounded-full ${subject.textDark ? "bg-ink" : "bg-white"}`}
                />
              </div>
              <span className={`text-sm font-bold tabular-nums ${text}`}>{subject.mastery}%</span>
            </div>
          </div>
          <motion.img
            src={subject.image}
            alt=""
            className="pointer-events-none absolute -right-4 -bottom-6 size-44 object-contain drop-shadow-2xl"
            animate={{ y: [0, -8, 0], rotate: [0, 6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.section>

        {/* Action grid */}
        <section className="grid grid-cols-2 gap-3 px-6 pt-6">
          {[
            { icon: Play, label: "Continue lesson", to: "/tutor", g: "gradient-peach" },
            { icon: Swords, label: "Quick duel", to: "/duel", g: "gradient-lilac" },
            { icon: FileText, label: "Past papers", to: "/papers", g: "gradient-sky" },
            { icon: Sparkles, label: "AI tutor", to: "/tutor", g: "gradient-mint" },
          ].map(({ icon: Icon, label, to, g }, i) => (
            <motion.button
              key={label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate({ to })}
              className={`flex h-24 flex-col justify-between rounded-3xl ${g} p-4 text-left text-white shadow-soft ring-1 ring-black/5`}
            >
              <Icon className="size-5" strokeWidth={2.4} />
              <span className="text-sm font-semibold leading-tight">{label}</span>
            </motion.button>
          ))}
        </section>

        {/* Topics */}
        <section className="px-6 pt-8 pb-12">
          <h3 className="mb-3 flex items-center gap-2 px-1 text-sm font-semibold text-muted-foreground">
            <BookOpen className="size-4" /> Topics
          </h3>
          <div className="space-y-3">
            {subject.topics.map((t, i) => (
              <motion.button
                key={t.name}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                onClick={() => navigate({ to: "/tutor" })}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center gap-4 rounded-2xl bg-white p-4 text-left shadow-soft ring-1 ring-black/5"
              >
                <div className="grid size-12 place-items-center rounded-xl bg-canvas text-xs font-bold tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-baseline justify-between">
                    <p className="text-sm font-semibold">{t.name}</p>
                    <span className="text-xs text-muted-foreground">{t.minutes} min</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-canvas">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${t.progress}%` }}
                      transition={{ delay: 0.4 + i * 0.05, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                      className={`h-full rounded-full ${gradientClass[subject.gradient]}`}
                    />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        <div className="px-6">
          <Link
            to="/duel"
            className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-ink text-base font-semibold text-white shadow-pop active:scale-[0.98]"
          >
            <Swords className="size-5" /> Start a duel in {subject.name}
          </Link>
        </div>
      </PageTransition>
    </AppShell>
  );
}
