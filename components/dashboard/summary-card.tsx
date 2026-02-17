import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { formatCurrency, formatPercent } from "@/lib/format";

interface SummaryCardProps {
  label: string;
  amount: number;
  changePct: number;
  icon: LucideIcon;
}

export function SummaryCard({
  label,
  amount,
  changePct,
  icon: Icon,
}: SummaryCardProps) {
  const positive = changePct >= 0;

  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-[0_12px_30px_-22px_rgba(15,23,42,0.6)] backdrop-blur">
      <header className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className="rounded-xl bg-slate-100 p-2 text-slate-700">
          <Icon className="h-4 w-4" />
        </span>
      </header>
      <p className="text-2xl font-semibold tracking-tight text-slate-900">
        {formatCurrency(amount)}
      </p>
      <div
        className={`mt-3 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold ${
          positive
            ? "bg-emerald-100 text-emerald-700"
            : "bg-rose-100 text-rose-700"
        }`}
      >
        {positive ? (
          <ArrowUpRight className="h-3.5 w-3.5" />
        ) : (
          <ArrowDownRight className="h-3.5 w-3.5" />
        )}
        {formatPercent(changePct)}
      </div>
    </article>
  );
}
