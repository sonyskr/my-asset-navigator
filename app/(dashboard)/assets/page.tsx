"use client";

import { Building, Coins, Landmark } from "lucide-react";
import { FinanceEntryForm } from "@/components/forms/finance-entry-form";
import { useFinance } from "@/context/finance-context";
import { formatCurrency } from "@/lib/format";

export default function AssetsPage() {
  const { assets, assetAllocation, totalAssets } = useFinance();

  return (
    <section className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
          Portfolio
        </p>
        <h2 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
          Assets
        </h2>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-200/70 bg-white/90 p-4">
          <div className="flex items-center gap-2 text-slate-500">
            <Coins className="h-4 w-4" />
            <p className="text-sm font-medium">Cash</p>
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {assetAllocation.cash.toFixed(1)}%
          </p>
        </article>
        <article className="rounded-2xl border border-slate-200/70 bg-white/90 p-4">
          <div className="flex items-center gap-2 text-slate-500">
            <Landmark className="h-4 w-4" />
            <p className="text-sm font-medium">Equity</p>
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {assetAllocation.equity.toFixed(1)}%
          </p>
        </article>
        <article className="rounded-2xl border border-slate-200/70 bg-white/90 p-4">
          <div className="flex items-center gap-2 text-slate-500">
            <Building className="h-4 w-4" />
            <p className="text-sm font-medium">Real Estate</p>
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {assetAllocation.real_estate.toFixed(1)}%
          </p>
        </article>
      </div>

      <FinanceEntryForm mode="asset" />

      <article className="rounded-2xl border border-slate-200/70 bg-white/90 p-5">
        <h3 className="text-sm font-semibold text-slate-900">
          Portfolio Breakdown ({formatCurrency(totalAssets)})
        </h3>
        <ul className="mt-4 space-y-3">
          {assets.map((asset) => (
            <li
              key={asset.id}
              className="rounded-xl border border-slate-200/70 bg-slate-50/70 px-4 py-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-medium text-slate-800">{asset.name}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    {asset.type.replace("_", " ")}
                  </p>
                </div>
                <p className="text-lg font-semibold text-slate-900">
                  {formatCurrency(asset.value)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}
