"use client";

import { Building2, Landmark, Scale, Wallet } from "lucide-react";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { useFinance } from "@/context/finance-context";
import { formatCurrency, formatPercent } from "@/lib/format";

const allocationColors = {
  cash: "bg-sky-500",
  equity: "bg-indigo-500",
  real_estate: "bg-emerald-500",
};

export default function OverviewPage() {
  const {
    assets,
    liabilities,
    totalAssets,
    totalLiabilities,
    totalIncome,
    balance,
    netWorth,
    assetAllocation,
  } = useFinance();

  const averageAssetChange =
    assets.length > 0
      ? assets.reduce((sum, asset) => sum + (asset.changePct ?? 0), 0) /
        assets.length
      : 0;

  const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100) : 0;
  const liabilityRatio =
    totalAssets > 0 ? -((totalLiabilities / totalAssets) * 100) : 0;

  return (
    <section className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
          Wealth Dashboard
        </p>
        <h2 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
          Net Worth Snapshot
        </h2>
      </header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          label="Net Worth"
          amount={netWorth}
          changePct={averageAssetChange}
          icon={Scale}
        />
        <SummaryCard
          label="Balance"
          amount={balance}
          changePct={savingsRate}
          icon={Wallet}
        />
        <SummaryCard
          label="Total Assets"
          amount={totalAssets}
          changePct={averageAssetChange}
          icon={Landmark}
        />
        <SummaryCard
          label="Total Liabilities"
          amount={totalLiabilities}
          changePct={liabilityRatio}
          icon={Building2}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-200/70 bg-white/90 p-5">
          <h3 className="text-sm font-semibold text-slate-900">
            Asset Allocation
          </h3>
          <div className="mt-4 space-y-3">
            {(Object.keys(allocationColors) as Array<keyof typeof allocationColors>).map(
              (type) => (
                <div key={type}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">
                      {type.replace("_", " ").toUpperCase()}
                    </span>
                    <span className="text-slate-500">
                      {formatPercent(assetAllocation[type])}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div
                      className={`h-2 rounded-full ${allocationColors[type]}`}
                      style={{ width: `${Math.min(assetAllocation[type], 100)}%` }}
                    />
                  </div>
                </div>
              ),
            )}
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200/70 bg-white/90 p-5">
          <h3 className="text-sm font-semibold text-slate-900">
            Debt Breakdown
          </h3>
          <ul className="mt-4 space-y-3">
            {liabilities.map((liability) => (
              <li
                key={liability.id}
                className="rounded-xl border border-slate-200/70 bg-slate-50 px-3 py-2"
              >
                <p className="text-sm font-medium text-slate-800">{liability.name}</p>
                <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                  <span>{liability.interestRate.toFixed(2)}% APR</span>
                  <span>{formatCurrency(liability.monthlyPayment)} / month</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-rose-700">
                  {formatCurrency(liability.balance)}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-slate-500">
            Savings rate:{" "}
            <span className="font-semibold text-slate-700">
              {formatPercent(savingsRate)}
            </span>{" "}
            of income after expenses.
          </p>
        </article>
      </div>
    </section>
  );
}
