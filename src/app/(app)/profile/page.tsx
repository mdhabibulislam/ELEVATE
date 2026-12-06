"use client";
import { ChevronRight } from "lucide-react";
import { Button, Card, Chip, Notice, PageHeader, Row } from "@/components/ui";
import { useApp } from "@/lib/app";
import { syncNow, useSyncState } from "@/lib/sync";
import * as store from "@/lib/store";

const LINKS: { href: string; title: string; sub: string }[] = [
  { href: "/profile/goals", title: "Goals", sub: "Weight and IELTS targets, dates and milestones" },
  { href: "/profile/settings", title: "Settings", sub: "Daily schedule, timezone, data export, account" },
  { href: "/profile/notifications", title: "Notifications", sub: "Reminder schedule and quiet hours" },
  { href: "/profile/materials", title: "Materials", sub: "Upload and manage your own study files" },
  { href: "/calendar", title: "Calendar", sub: "Training days, lessons and mock examinations" },
  { href: "/progress/reports", title: "Weekly reports", sub: "Fitness and IELTS summaries with exports" },
  { href: "/profile/research", title: "Research and methodology", sub: "Sources, rules and limitations behind the plan" },
  { href: "/install", title: "Install on iPhone", sub: "Add ELEVATE to your Home Screen" },
];

export default function ProfileHub() {
  const { profile, email, mode, signOut } = useApp();
  const sync = useSyncState();
  store.useStoreVersion();
  const pending = store.dirtyCount();
  return (
    <div>
      <PageHeader title="Profile" kicker={profile?.full_name || "You"} />
      <Card>
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate text-[15px] font-medium">{email ?? "No account on this device"}</div>
            <div className="mt-0.5 text-xs text-muted-foreground">
              {mode === "cloud" ? (sync.lastSyncedAt ? `Last synced ${new Date(sync.lastSyncedAt).toLocaleString()}` : "Not synced yet") : "Data is stored on this device only"}
              {mode === "cloud" && pending > 0 ? ` · ${pending} change${pending === 1 ? "" : "s"} waiting` : ""}
            </div>
          </div>
          <Chip tone={mode === "cloud" ? (sync.status === "error" ? "danger" : sync.status === "offline" ? "warning" : "success") : "neutral"}>{mode === "cloud" ? sync.status : "device only"}</Chip>
        </div>
        {mode === "cloud" && (
          <Button className="mt-3" size="sm" variant="secondary" disabled={sync.status === "syncing"} onClick={() => void syncNow()}>
            Sync now
          </Button>
        )}
        {sync.error && <p className="mt-2 text-xs text-danger">{sync.error}</p>}
      </Card>
      {mode === "device-only" && (
        <div className="mt-3">
          <Notice title="Device-only mode">No Supabase project is configured, so there is no account, no backup and no push notifications. Export your data from Settings to keep a copy.</Notice>
        </div>
      )}
      <Card className="mt-3 !py-1">
        {LINKS.map((l) => (
          <Row key={l.href} href={l.href} title={l.title} sub={l.sub} right={<ChevronRight size={18} className="text-muted-foreground" />} />
        ))}
      </Card>
      {mode === "cloud" && (
        <Button className="mt-5" block variant="secondary" onClick={() => void signOut()}>
          Log out
        </Button>
      )}
    </div>
  );
}
