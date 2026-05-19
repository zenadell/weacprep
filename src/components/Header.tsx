import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { Bell } from "lucide-react";

export default function Header({ name = "Ayo Bakare", greeting = "Good morning" }: { name?: string; greeting?: string }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-end justify-between px-6 pt-12 pb-6"
    >
      <div className="space-y-1">
        <p className="text-sm font-medium text-muted-foreground">{greeting},</p>
        <h1 className="max-w-[14ch] text-[2.1rem] font-semibold leading-none tracking-tight text-ink">
          {name}
        </h1>
      </div>
      <div className="flex items-center gap-3">
        <Link
          to="/notifications"
          className="relative grid size-11 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-black/5 transition-transform active:scale-95"
        >
          <Bell className="size-5 text-ink" strokeWidth={2.2} />
          <span className="absolute right-2 top-2 size-2.5 rounded-full bg-coral ring-2 ring-white" />
        </Link>
        <Link to="/profile" className="size-12 overflow-hidden rounded-2xl bg-gradient-to-br from-peach to-coral ring-1 ring-black/5">
          <div className="grid h-full w-full place-items-center text-lg font-bold text-white">
            {name.charAt(0)}
          </div>
        </Link>
      </div>
    </motion.header>
  );
}
