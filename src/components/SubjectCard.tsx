import { motion } from "motion/react";
import { type ReactNode } from "react";

interface Props {
  title: string;
  subtitle?: string;
  gradient: "peach" | "mint" | "lilac" | "butter" | "sky" | "rose";
  percent?: number;
  image?: string;
  imageAlt?: string;
  large?: boolean;
  textDark?: boolean;
  children?: ReactNode;
  onClick?: () => void;
}

const gradientClass: Record<Props["gradient"], string> = {
  peach: "gradient-peach",
  mint: "gradient-mint",
  lilac: "gradient-lilac",
  butter: "gradient-butter",
  sky: "gradient-sky",
  rose: "gradient-rose",
};

export default function SubjectCard({
  title,
  subtitle,
  gradient,
  percent,
  image,
  imageAlt,
  large,
  textDark,
  children,
  onClick,
}: Props) {
  const text = textDark ? "text-ink" : "text-white";
  const subText = textDark ? "text-ink/70" : "text-white/80";

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[32px] p-6 text-left ring-1 ring-black/5 shadow-soft ${gradientClass[gradient]} ${large ? "h-48" : "h-44"}`}
    >
      <div className="relative z-10 flex items-start justify-between">
        <div className="space-y-1">
          <h4 className={`text-2xl font-semibold leading-tight ${text}`}>{title}</h4>
          {subtitle && <p className={`text-sm ${subText}`}>{subtitle}</p>}
        </div>
        {percent !== undefined && (
          <div className="relative size-16 shrink-0">
            <svg viewBox="0 0 36 36" className="size-16 -rotate-90">
              <circle cx="18" cy="18" r="15" fill="none" stroke={textDark ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.25)"} strokeWidth="3" />
              <motion.circle
                cx="18" cy="18" r="15" fill="none"
                stroke={textDark ? "var(--ink)" : "white"}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={94.2}
                initial={{ strokeDashoffset: 94.2 }}
                animate={{ strokeDashoffset: 94.2 - (94.2 * percent) / 100 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
            <div className={`absolute inset-0 flex items-center justify-center text-xs font-bold ${text}`}>
              {percent}%
            </div>
          </div>
        )}
      </div>
      {children && <div className="relative z-10">{children}</div>}
      {image && (
        <motion.img
          src={image}
          alt={imageAlt ?? ""}
          loading="lazy"
          className="pointer-events-none absolute -bottom-6 -right-6 size-36 object-contain drop-shadow-xl"
          animate={{ y: [0, -6, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
    </motion.button>
  );
}
