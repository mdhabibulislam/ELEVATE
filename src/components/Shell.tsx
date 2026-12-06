"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChartNoAxesCombined, CloudOff, Dumbbell, GraduationCap, House, RefreshCw, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { useApp } from "@/lib/app";
import { useSyncState } from "@/lib/sync";
import { formatDate, today } from "@/lib/dates";
import { cx, Logo } from "./ui";

const TABS = [
  { href: "/today", label: "Today", icon: House },
  { href: "/fitness", label: "Fitness", icon: Dumbbell },
  { href: "/ielts", label: "IELTS", icon: GraduationCap },
  { href: "/progress", label: "Progress", icon: ChartNoAxesCombined },
  { href: "/profile", label: "Profile", icon: UserRound },
];

/** Focused routes hide the tab bar so nothing competes with a workout or an examination. */
const FOCUS = ["/fitness/workout", "/ielts/exam", "/ielts/lesson"];

export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { status, profile } = useApp();
  const sync = useSyncState();
  const focus = FOCUS.some((f) => path.startsWith(f));
  const top = TABS.some((t) => t.href === path);

  if (status !== "ready" || !profile?.onboarded_at) {
    return (
      <div className="flex min-h-dvh items-center justify-center" aria-busy="true">
        <Logo size={44} />
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-dvh w-full max-w-3xl">
      {top && (
        <header className="glass-nav sticky top-0 z-30 border-b border-white/[0.06]" style={{ paddingTop: "var(--safe-top)" }}>
          <div className="flex h-14 items-center justify-between px-4">
            <Link href="/today" aria-label="ELEVATE home">
              <Logo wordmark size={26} />
            </Link>
            <div className="flex items-center gap-1">
              <span className="mr-2 text-xs text-muted-foreground">{formatDate(today(), { weekday: "short", day: "numeric", month: "short" })}</span>
              {sync.status === "offline" && <CloudOff size={16} className="mr-1 text-warning" aria-label="Offline – changes are saved on this device" />}
              {sync.status === "syncing" && <RefreshCw size={15} className="mr-1 animate-spin text-muted-foreground" aria-label="Syncing" />}
              <Link href="/profile/notifications" aria-label="Notifications" className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground active:bg-[#141414]">
                <Bell size={20} />
              </Link>
            </div>
          </div>
        </header>
      )}
      <main
        className="px-4"
        style={{
          paddingTop: top ? "1.25rem" : "calc(var(--safe-top) + 1rem)",
          paddingBottom: focus ? "calc(var(--safe-bottom) + 1.5rem)" : "calc(var(--safe-bottom) + 96px)",
        }}
      >
        {children}
      </main>
      {!focus && (
        <nav aria-label="Primary" className="glass-nav fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.06]" style={{ paddingBottom: "var(--safe-bottom)" }}>
          <ul className="mx-auto flex h-16 max-w-3xl items-stretch">
            {TABS.map((t) => {
              const active = path === t.href || path.startsWith(t.href + "/");
              const Icon = t.icon;
              return (
                <li key={t.href} className="flex-1">
                  <Link href={t.href} aria-current={active ? "page" : undefined} className={cx("flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium", active ? "text-primary" : "text-muted-foreground")}>
                    <Icon size={22} strokeWidth={active ? 2.4 : 1.9} />
                    {t.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
