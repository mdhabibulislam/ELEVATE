import { Logo } from "@/components/ui";

/** Launch screen. AppProvider redirects to /today (returning user) or /welcome (first run). */
export default function Home() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background">
      <Logo size={56} />
    </div>
  );
}
