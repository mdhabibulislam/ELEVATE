"use client";
import { MotionConfig } from "motion/react";
import { Suspense, useEffect, useState, type ReactNode } from "react";
import { AppProvider } from "@/lib/app";

function ServiceWorker() {
  const [waiting, setWaiting] = useState<ServiceWorker | null>(null);
  useEffect(() => {
    if (!("serviceWorker" in navigator) || process.env.NODE_ENV !== "production") return;
    let reloaded = false;
    let active = true;
    let reg: ServiceWorkerRegistration | undefined;
    const hadController = Boolean(navigator.serviceWorker.controller);
    const check = () => { if (document.visibilityState === "visible") void reg?.update().catch(() => {}); };
    const found = () => {
      const sw = reg?.installing;
      sw?.addEventListener("statechange", () => {
        if (active && sw.state === "installed" && navigator.serviceWorker.controller) setWaiting(sw);
      });
    };
    const changed = () => {
      if (!hadController || reloaded) return;
      reloaded = true;
      window.location.reload();
    };
    navigator.serviceWorker.addEventListener("controllerchange", changed);
    navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).then(r => {
      if (!active) return;
      reg = r;
      if (reg.waiting && navigator.serviceWorker.controller) setWaiting(reg.waiting);
      reg.addEventListener("updatefound", found);
      document.addEventListener("visibilitychange", check);
    }).catch(e => console.error("Service worker registration failed", e));
    return () => {
      active = false;
      reg?.removeEventListener("updatefound", found);
      document.removeEventListener("visibilitychange", check);
      navigator.serviceWorker.removeEventListener("controllerchange", changed);
    };
  }, []);
  if (!waiting) return null;
  return (
    <div className="fixed inset-x-3 z-[60] flex items-center justify-between gap-3 rounded-[12px] border border-border bg-[#111] p-3 text-sm" style={{ bottom: "calc(84px + var(--safe-bottom))" }} role="status">
      <span>A new version of ELEVATE is ready.</span>
      <button type="button" className="h-9 rounded-[8px] bg-primary px-3 font-semibold text-black" onClick={() => waiting.postMessage({ type: "SKIP_WAITING" })}>
        Update
      </button>
    </div>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={null}>
        <AppProvider>{children}</AppProvider>
      </Suspense>
      <ServiceWorker />
    </MotionConfig>
  );
}
