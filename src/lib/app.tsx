"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import * as store from "./store";
import { supabase, supabaseConfigured } from "./supabase";
import { startSyncLoop, syncNow } from "./sync";
import { setTimezone, DEFAULT_TZ } from "./dates";
import type { Goal, Profile, Schedule, UserPreferences } from "./types";

export const LOCAL_USER = "local";

export const DEFAULT_SCHEDULE: Schedule = {
  wake: "06:30",
  weigh: "06:45",
  breakfast: "07:00",
  workout: "07:30",
  vocab: "10:30",
  lunch: "13:30",
  snack: "16:30",
  lesson: "19:30",
  practice: "20:15",
  dinner: "21:00",
  speaking: "21:45",
  review: "22:30",
  sleep: "23:00",
  workStart: "09:00",
  workEnd: "17:00",
};

export const NOTIFICATION_CATEGORIES: { key: string; label: string; group: "Fitness" | "IELTS" | "General" }[] = [
  { key: "weight", label: "Morning weight check-in", group: "Fitness" },
  { key: "meal", label: "Meals", group: "Fitness" },
  { key: "workout", label: "Workout and recovery", group: "Fitness" },
  { key: "ielts", label: "Daily lesson and practice", group: "IELTS" },
  { key: "vocab", label: "Vocabulary revision", group: "IELTS" },
  { key: "mock", label: "Weekly mock examination", group: "IELTS" },
  { key: "review", label: "Daily review", group: "General" },
  { key: "report", label: "Weekly progress report", group: "General" },
];

export function defaultPreferences(): Omit<UserPreferences, "id" | "user_id" | "created_at" | "updated_at" | "deleted_at"> {
  return {
    timezone: DEFAULT_TZ,
    schedule: DEFAULT_SCHEDULE,
    study_minutes: 120,
    bengali_meanings: true,
    listening_format: "computer",
    quiet_start: "23:00",
    quiet_end: "06:30",
    notification_categories: Object.fromEntries(NOTIFICATION_CATEGORIES.map((c) => [c.key, true])),
    missed_reminders: false,
    food_budget_bdt: null,
    food_prices: {},
    meal_scale: 1,
  };
}

interface AppCtx {
  status: "loading" | "signed-out" | "ready";
  mode: "device-only" | "cloud";
  userId: string;
  email: string | null;
  profile: Profile | undefined;
  prefs: UserPreferences | undefined;
  weightGoal: Goal | undefined;
  ieltsGoal: Goal | undefined;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AppCtx | null>(null);

const PUBLIC_PATHS = ["/welcome", "/login", "/offline", "/install"];

export function AppProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const [status, setStatus] = useState<AppCtx["status"]>("loading");
  const [startupError, setStartupError] = useState("");
  const [user, setUser] = useState<{ id: string; email: string | null }>({ id: "", email: null });
  const ready = store.useStoreReady();

  useEffect(() => {
    let stopSync = () => {};
    let cancelled = false;
    let sequence = 0;
    const open = async (id: string, email: string | null) => {
      const token = ++sequence;
      stopSync();
      try {
        await store.openStore(id);
        if (cancelled || token !== sequence || !store.isReady() || store.userId() !== id) return;
        setUser({ id, email });
        setStartupError("");
        setStatus("ready");
        stopSync = startSyncLoop();
      } catch (error) {
        if (!cancelled && token === sequence) setStartupError(error instanceof Error ? error.message : String(error));
      }
    };
    const sb = supabase();
    if (!sb) {
      void open(LOCAL_USER, null);
      return () => {
        cancelled = true;
      };
    }
    void sb.auth.getSession().then(({ data }) => {
      if (data.session) void open(data.session.user.id, data.session.user.email ?? null);
      else setStatus("signed-out");
    });
    const { data: sub } = sb.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session) void open(session.user.id, session.user.email ?? null);
      if (event === "SIGNED_OUT") {
        sequence++;
        stopSync();
        store.closeStore();
        setStatus("signed-out");
      }
    });
    return () => {
      cancelled = true;
      stopSync();
      sub.subscription.unsubscribe();
    };
  }, []);

  const profiles = store.useRows("profiles");
  const prefsRows = store.useRows("user_preferences");
  const goals = store.useRows("goals");
  const profile = profiles.find((p) => p.id === user.id);
  const prefs = prefsRows.find((p) => p.id === user.id);

  useEffect(() => {
    if (prefs?.timezone) setTimezone(prefs.timezone);
  }, [prefs?.timezone]);

  // Route gating: signed-out → welcome; signed-in but not set up → onboarding.
  const isPublic = PUBLIC_PATHS.some((p) => path.startsWith(p));
  useEffect(() => {
    if (status === "loading") return;
    if (status === "signed-out") {
      if (!isPublic) router.replace("/welcome");
      return;
    }
    if (!ready) return;
    const onboarded = Boolean(profile?.onboarded_at);
    if (!onboarded && !isPublic && !path.startsWith("/onboarding")) router.replace(supabaseConfigured ? "/onboarding" : "/welcome");
    if (onboarded && (path === "/" || path.startsWith("/welcome") || path.startsWith("/login") || path.startsWith("/onboarding"))) router.replace("/today");
    if (!onboarded && path === "/") router.replace("/welcome");
  }, [status, ready, profile?.onboarded_at, path, isPublic, router]);

  const value = useMemo<AppCtx>(
    () => ({
      status: status === "ready" && !ready ? "loading" : status,
      mode: supabaseConfigured ? "cloud" : "device-only",
      userId: user.id,
      email: user.email,
      profile,
      prefs,
      weightGoal: goals.find((g) => g.kind === "weight"),
      ieltsGoal: goals.find((g) => g.kind === "ielts"),
      signOut: async () => {
        const sb = supabase();
        if (!sb) return;
        await syncNow();
        const id = user.id;
        await sb.auth.signOut();
        // private data does not stay on the device after logout
        await store.wipeLocal(id);
        if ("caches" in window) await caches.delete("elevate-private").catch(() => {});
        router.replace("/welcome");
      },
    }),
    [status, ready, user, profile, prefs, goals, router],
  );

  if (startupError) return <main className="mx-auto max-w-md space-y-4 p-6 pt-20"><h1 className="heading text-3xl">Could not open ELEVATE</h1><p>Device storage is unavailable. Check browser storage permissions and available space, then retry. Do not clear existing site data without a backup.</p><p className="text-sm text-muted-foreground">{startupError}</p><button className="rounded-lg bg-primary px-4 py-3 font-semibold text-black" onClick={() => window.location.reload()}>Retry</button></main>;
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp outside AppProvider");
  return v;
}

/** Update the singleton preferences row. */
export function updatePrefs(changes: Partial<UserPreferences>) {
  const id = store.userId();
  const cur = store.get("user_preferences", id);
  store.put("user_preferences", { ...defaultPreferences(), ...(cur ?? {}), ...changes, id });
}

export function updateProfile(changes: Partial<Profile>) {
  const id = store.userId();
  const cur = store.get("profiles", id);
  if (!cur) return;
  store.put("profiles", { ...cur, ...changes, id });
}
