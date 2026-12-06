"use client";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ReactNode } from "react";

export const ORANGE = "#FF4D00";
export const NEUTRAL = "#8C8C8C";
export const SECONDARY = "#E8E8E8";

const axis = { stroke: "#2a2a2a", tick: { fill: "#8C8C8C", fontSize: 11, fontFamily: "var(--font-inter)" }, tickLine: false } as const;
const tooltip = {
  contentStyle: { background: "#111", border: "1px solid #2a2a2a", borderRadius: 10, fontSize: 12, color: "#F7F7F7" },
  labelStyle: { color: "#8C8C8C", marginBottom: 4 },
  cursor: { stroke: "#333" },
} as const;

export interface Series {
  key: string;
  name: string;
  color?: string;
  dashed?: boolean;
  dots?: boolean;
}

/** Line chart: orange = actual recorded values, neutral dashed = target / plan. Only recorded points are drawn. */
export function TrendChart({ data, x, series, unit, domain, height = 220, yLabel }: { data: Record<string, unknown>[]; x: string; series: Series[]; unit?: string; domain?: [number | string, number | string]; height?: number; yLabel: string }) {
  return (
    <div style={{ height }} role="img" aria-label={`${yLabel} chart: ${series.map((s) => s.name).join(", ")}`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -14 }}>
          <CartesianGrid stroke="#1a1a1a" vertical={false} />
          <XAxis dataKey={x} {...axis} minTickGap={28} />
          <YAxis {...axis} axisLine={false} domain={domain ?? ["auto", "auto"]} width={46} unit={unit ? ` ${unit}` : undefined} allowDecimals />
          <Tooltip {...tooltip} formatter={(v, n) => [`${typeof v === "number" ? Math.round(v * 100) / 100 : v}${unit ? ` ${unit}` : ""}`, n]} />
          {series.map((s) => (
            <Line key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color ?? (s.dashed ? NEUTRAL : ORANGE)} strokeWidth={s.dashed ? 1.5 : 2.5} strokeDasharray={s.dashed ? "5 5" : undefined} dot={s.dots === false || s.dashed ? false : { r: 2.5, fill: s.color ?? ORANGE, strokeWidth: 0 }} activeDot={{ r: 4 }} connectNulls isAnimationActive={false} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BarsChart({ data, x, bars, unit, height = 200, yLabel, domain }: { data: Record<string, unknown>[]; x: string; bars: Series[]; unit?: string; height?: number; yLabel: string; domain?: [number | string, number | string] }) {
  return (
    <div style={{ height }} role="img" aria-label={`${yLabel} chart: ${bars.map((s) => s.name).join(", ")}`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -14 }}>
          <CartesianGrid stroke="#1a1a1a" vertical={false} />
          <XAxis dataKey={x} {...axis} minTickGap={12} />
          <YAxis {...axis} axisLine={false} width={46} unit={unit ? ` ${unit}` : undefined} domain={domain} />
          <Tooltip {...tooltip} cursor={{ fill: "rgba(255,255,255,0.04)" }} formatter={(v, n) => [`${typeof v === "number" ? Math.round(v * 100) / 100 : v}${unit ? ` ${unit}` : ""}`, n]} />
          {bars.map((s) => (
            <Bar key={s.key} dataKey={s.key} name={s.name} fill={s.color ?? ORANGE} radius={[3, 3, 0, 0]} maxBarSize={28} isAnimationActive={false} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Legend({ items }: { items: { name: string; color?: string; dashed?: boolean }[] }) {
  return (
    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
      {items.map((i) => (
        <span key={i.name} className="inline-flex items-center gap-1.5">
          <span className="inline-block h-0 w-5 border-t-2" style={{ borderColor: i.color ?? (i.dashed ? NEUTRAL : ORANGE), borderStyle: i.dashed ? "dashed" : "solid" }} />
          {i.name}
        </span>
      ))}
    </div>
  );
}

export function ChartCard({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="rounded-[14px] border border-border bg-card p-4">
      <h3 className="heading text-xl">{title}</h3>
      {note && <p className="mt-0.5 text-xs text-muted-foreground">{note}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function NoData({ children }: { children: ReactNode }) {
  return <div className="flex h-28 items-center justify-center rounded-[10px] border border-dashed border-border px-4 text-center text-sm text-muted-foreground">{children}</div>;
}
