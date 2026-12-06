"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, X } from "lucide-react";
import { useEffect, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Original ELEVATE mark: an E whose arms rise in length and are cut on an ascending diagonal. */
export function Logo({ size = 28, wordmark = false, className }: { size?: number; wordmark?: boolean; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-2", className)}>
      <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="ELEVATE">
        <rect width="100" height="100" rx="22" fill="#080808" />
        <path d="M22 20h14v60H22z" fill="#FF4D00" />
        <path d="M36 66h20l-6 14H36z" fill="#FF4D00" />
        <path d="M36 43h32l-6 14H36z" fill="#FF4D00" />
        <path d="M36 20h44l-6 14H36z" fill="#FF4D00" />
      </svg>
      {wordmark && <span className="heading text-xl tracking-[0.08em]">ELEVATE</span>}
    </span>
  );
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "glow" | "secondary" | "ghost" | "danger"; size?: "md" | "sm"; block?: boolean };

const btnBase = "inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold select-none transition-[transform,background-color,border-color,opacity] duration-150 active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none";
const btnVariant = {
  primary: "bg-primary text-black active:bg-[#e04400]",
  glow: "cta-primary",
  secondary: "bg-[#141414] text-foreground border border-border active:bg-[#1c1c1c]",
  ghost: "text-muted-foreground active:text-foreground",
  danger: "bg-transparent text-danger border border-danger/40 active:bg-danger/10",
};
const btnSize = { md: "h-[50px] px-5 text-[15px]", sm: "h-10 px-3.5 text-sm" };

export function Button({ variant = "primary", size = "md", block, className, ...p }: BtnProps) {
  return <button type="button" {...p} className={cx(btnBase, btnVariant[variant], btnSize[size], block && "w-full", className)} />;
}

export function LinkButton({ href, variant = "primary", size = "md", block, className, children }: { href: string; variant?: BtnProps["variant"]; size?: "md" | "sm"; block?: boolean; className?: string; children: ReactNode }) {
  return (
    <Link href={href} className={cx(btnBase, btnVariant[variant ?? "primary"], btnSize[size], block && "w-full", className)}>
      {children}
    </Link>
  );
}

export function Card({ className, children, as: As = "div", ...rest }: { className?: string; children: ReactNode; as?: "div" | "section" | "article"; id?: string }) {
  return (
    <As {...rest} className={cx("rounded-[14px] border border-border bg-card p-4", className)}>
      {children}
    </As>
  );
}

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("label text-muted-foreground", className)}>{children}</div>;
}

export function Stat({ value, unit, label, sub, size = "md", muted }: { value: ReactNode; unit?: string; label: string; sub?: ReactNode; size?: "sm" | "md" | "lg"; muted?: boolean }) {
  const s = size === "lg" ? "text-6xl" : size === "md" ? "text-4xl" : "text-2xl";
  return (
    <div className="min-w-0">
      <Label>{label}</Label>
      <div className={cx("stat mt-1.5", s, muted && "!text-foreground")}>
        {value}
        {unit && <span className="ml-1 text-[0.45em] font-bold text-muted-foreground">{unit}</span>}
      </div>
      {sub && <div className="mt-1 text-xs text-muted-foreground">{sub}</div>}
    </div>
  );
}

export function ProgressBar({ value, className, label }: { value: number; className?: string; label?: string }) {
  const v = Math.min(100, Math.max(0, value));
  return (
    <div className={cx("h-1.5 w-full overflow-hidden rounded-full bg-[#1c1c1c]", className)} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v)} aria-label={label ?? "Progress"}>
      <div className="h-full rounded-full bg-primary transition-[width] duration-300" style={{ width: `${v}%` }} />
    </div>
  );
}

const fieldCls = "w-full rounded-[10px] border border-border bg-[#0b0b0b] px-3.5 h-12 text-foreground placeholder:text-[#555] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

export function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>}
      {error && (
        <span role="alert" className="mt-1 block text-xs text-danger">
          {error}
        </span>
      )}
    </label>
  );
}

export function Input({ className, ...p }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...p} className={cx(fieldCls, className)} />;
}
export function Select({ className, children, ...p }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select {...p} className={cx(fieldCls, "appearance-none", className)}>
      {children}
    </select>
  );
}
export function Textarea({ className, ...p }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...p} className={cx(fieldCls, "h-auto min-h-24 py-3 leading-relaxed", className)} />;
}

export function Segmented<T extends string>({ value, onChange, options, className, label }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[]; className?: string; label: string }) {
  return (
    <div role="tablist" aria-label={label} className={cx("no-scrollbar flex gap-1 overflow-x-auto rounded-[10px] border border-border bg-[#0b0b0b] p-1", className)}>
      {options.map((o) => (
        <button
          key={o.value}
          role="tab"
          type="button"
          aria-selected={o.value === value}
          onClick={() => onChange(o.value)}
          className={cx("h-9 flex-1 whitespace-nowrap rounded-[7px] px-3 text-sm font-semibold transition-colors", o.value === value ? "bg-primary text-black" : "text-muted-foreground")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} className={cx("relative h-7 w-12 shrink-0 rounded-full transition-colors", checked ? "bg-primary" : "bg-[#2a2a2a]")}>
      <span className={cx("absolute top-0.5 h-6 w-6 rounded-full bg-white transition-[left]", checked ? "left-[22px]" : "left-0.5")} />
    </button>
  );
}

export function Row({ title, sub, right, href, onClick }: { title: ReactNode; sub?: ReactNode; right?: ReactNode; href?: string; onClick?: () => void }) {
  const inner = (
    <>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[15px] font-medium">{title}</div>
        {sub && <div className="mt-0.5 text-xs text-muted-foreground">{sub}</div>}
      </div>
      {right}
    </>
  );
  const cls = "flex min-h-14 w-full items-center gap-3 border-b border-border py-3 text-left last:border-b-0";
  if (href)
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  if (onClick)
    return (
      <button type="button" onClick={onClick} className={cls}>
        {inner}
      </button>
    );
  return <div className={cls}>{inner}</div>;
}

export function Chip({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "accent" | "success" | "warning" | "danger" }) {
  const tones = {
    neutral: "border-border text-muted-foreground",
    accent: "border-primary/50 text-primary",
    success: "border-success/50 text-success",
    warning: "border-warning/50 text-warning",
    danger: "border-danger/50 text-danger",
  };
  return <span className={cx("inline-flex h-6 items-center rounded-[6px] border px-2 text-[11px] font-semibold uppercase tracking-wide", tones[tone])}>{children}</span>;
}

export function Empty({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="rounded-[14px] border border-dashed border-border px-5 py-8 text-center">
      <div className="heading text-xl">{title}</div>
      {children && <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">{children}</p>}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}

export function Notice({ tone = "info", title, children }: { tone?: "info" | "warning" | "danger"; title?: string; children: ReactNode }) {
  const tones = { info: "border-border", warning: "border-warning/40", danger: "border-danger/50" };
  return (
    <div className={cx("rounded-[12px] border bg-[#0c0c0c] p-3.5 text-sm leading-relaxed text-[#cfcfcf]", tones[tone])}>
      {title && <div className={cx("label mb-1.5", tone === "info" ? "text-muted-foreground" : tone === "warning" ? "text-warning" : "text-danger")}>{title}</div>}
      {children}
    </div>
  );
}

/** Screen header for secondary pages (back button + title). */
export function PageHeader({ title, kicker, back, right }: { title: string; kicker?: string; back?: string | true; right?: ReactNode }) {
  const router = useRouter();
  return (
    <header className="mb-5 flex items-end gap-3">
      {back && (
        <button type="button" aria-label="Back" onClick={() => (typeof back === "string" ? router.push(back) : router.back())} className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground active:bg-[#141414]">
          <ChevronLeft size={24} />
        </button>
      )}
      <div className="min-w-0 flex-1">
        {kicker && <Label className="mb-1 !text-primary">{kicker}</Label>}
        <h1 className="display text-[2.5rem]">{title}</h1>
      </div>
      {right}
    </header>
  );
}

export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={title}>
          <motion.div className="absolute inset-0 bg-black/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} onClick={onClose} />
          <motion.div
            className="relative max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-t-[18px] border border-border bg-[#0d0d0d] p-5 sm:rounded-[18px]"
            style={{ paddingBottom: "calc(1.25rem + var(--safe-bottom))" }}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="heading text-2xl">{title}</h2>
              <button type="button" aria-label="Close" onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground active:bg-[#1a1a1a]">
                <X size={20} />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/** Staggered cinematic entrance – used only on welcome / onboarding / major summaries. */
export function Reveal({ index = 0, children, className }: { index?: number; children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 32, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}>
      {children}
    </motion.div>
  );
}

export function SectionTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-3 mt-8 flex items-end justify-between gap-3">
      <h2 className="heading text-2xl">{children}</h2>
      {right}
    </div>
  );
}
