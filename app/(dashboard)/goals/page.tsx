"use client";

import { Target } from "lucide-react";
import { useFinance } from "@/context/finance-context";
import { formatCurrency, formatDate } from "@/lib/format";

function getMonthsRemaining(targetDate: string) {
  const now = new Date();
  const target = new Date(targetDate);
  const months =
    (target.getFullYear() - now.getFullYear()) * 12 +
    (target.getMonth() - now.getMonth());

  return Math.max(months, 1);
}

export default function GoalsPage() {
  const { balance, goals } = useFinance();

  const totalGap = goals.reduce(
    (sum, goal) => sum + Math.max(goal.targetAmount - goal.currentAmount, 0),
    0,
  );

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Planning
          </p>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
            Goals
          </h2>
        </div>
        <article className="rounded-xl border border-slate-200/70 bg-white/90 px-4 py-3 text-sm">
          <p className="text-slate-500">Available monthly balance</p>
          <p className="font-semibold text-slate-900">{formatCurrency(balance)}</p>
        </article>
      </header>

      <article className="rounded-2xl border border-slate-200/70 bg-white/90 p-5">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <Target className="h-4 w-4 text-indigo-600" />
          Total target gap: {formatCurrency(totalGap)}
        </div>
      </article>

      <div className="grid gap-4 lg:grid-cols-2">
        {goals.map((goal) => {
          const progress = Math.min(
            (goal.currentAmount / goal.targetAmount) * 100,
            100,
          );
          const remaining = Math.max(goal.targetAmount - goal.currentAmount, 0);
          const monthlyNeeded = remaining / getMonthsRemaining(goal.targetDate);

          return (
            <article
              key={goal.id}
              className="rounded-2xl border border-slate-200/70 bg-white/90 p-5"
            >
              <h3 className="text-base font-semibold text-slate-900">{goal.title}</h3>
              <p className="mt-1 text-xs text-slate-500">
                Target Date: {formatDate(goal.targetDate)}
              </p>

              <div className="mt-4 h-2 rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-indigo-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="mt-3 grid gap-1 text-sm">
                <p className="text-slate-600">
                  Saved:{" "}
                  <span className="font-semibold text-slate-900">
                    {formatCurrency(goal.currentAmount)}
                  </span>
                </p>
                <p className="text-slate-600">
                  Remaining:{" "}
                  <span className="font-semibold text-slate-900">
                    {formatCurrency(remaining)}
                  </span>
                </p>
                <p className="text-slate-600">
                  Needed / month:{" "}
                  <span className="font-semibold text-indigo-700">
                    {formatCurrency(monthlyNeeded)}
                  </span>
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
