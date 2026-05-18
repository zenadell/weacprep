import { type ReactNode } from "react";
import BottomNav from "./BottomNav";

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas font-sans text-ink antialiased">
      <div className="mx-auto flex min-h-screen max-w-[460px] flex-col pb-32">
        {children}
      </div>
      <BottomNav />
    </div>
  );
}
