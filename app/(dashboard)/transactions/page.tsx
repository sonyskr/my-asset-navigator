"use client";

import { ArrowDownCircle, ArrowUpCircle } from "lucide-react";
import { FinanceEntryForm } from "@/components/forms/finance-entry-form";
import { useFinance } from "@/context/finance-context";
import { formatCurrency, formatDate } from "@/lib/format";

export default function TransactionsPage() {
  const { transactions, totalIncome, totalExpenses } = useFinance();

  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).valueOf() - new Date(a.date).valueOf(),
  );

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Cash Flow
          </p>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
            Transactions
          </h2>
        </div>
        <div className="rounded-xl border border-slate-200/70 bg-white/85 px-4 py-2 text-sm">
          <p className="text-slate-500">
            Income <span className="font-semibold text-emerald-700">{formatCurrency(totalIncome)}</span>
          </p>
          <p className="text-slate-500">
            Expenses{" "}
            <span className="font-semibold text-rose-700">
              {formatCurrency(totalExpenses)}
            </span>
          </p>
        </div>
      </header>

      <FinanceEntryForm mode="expense" />

      <article className="overflow-x-auto rounded-2xl border border-slate-200/70 bg-white/90">
        <table className="w-full min-w-[660px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50/70 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Note</th>
              <th className="px-4 py-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {sortedTransactions.map((transaction) => {
              const isIncome = transaction.type === "income";

              return (
                <tr key={transaction.id} className="border-b border-slate-100 last:border-none">
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold ${
                        isIncome
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {isIncome ? (
                        <ArrowUpCircle className="h-3.5 w-3.5" />
                      ) : (
                        <ArrowDownCircle className="h-3.5 w-3.5" />
                      )}
                      {transaction.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700">
                    {transaction.category}
                  </td>
                  <td className="px-4 py-3 text-slate-500">{formatDate(transaction.date)}</td>
                  <td className="px-4 py-3 text-slate-500">{transaction.note ?? "-"}</td>
                  <td
                    className={`px-4 py-3 text-right font-semibold ${
                      isIncome ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {isIncome ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </article>
    </section>
  );
}
