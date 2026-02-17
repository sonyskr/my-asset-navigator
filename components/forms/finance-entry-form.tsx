"use client";

import { useMemo, useState } from "react";
import { PlusCircle } from "lucide-react";
import { useFinance } from "@/context/finance-context";
import type { AssetType } from "@/types/finance";

interface FinanceEntryFormProps {
  mode: "expense" | "asset";
}

export function FinanceEntryForm({ mode }: FinanceEntryFormProps) {
  const { addAsset, addTransaction } = useFinance();
  const [category, setCategory] = useState("General");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const [assetType, setAssetType] = useState<AssetType>("cash");
  const [assetName, setAssetName] = useState("");
  const [institution, setInstitution] = useState("");
  const [ticker, setTicker] = useState("");
  const [shares, setShares] = useState("");
  const [price, setPrice] = useState("");
  const [address, setAddress] = useState("");
  const [mortgageBalance, setMortgageBalance] = useState("");

  const equityValue = useMemo(() => {
    const shareCount = Number(shares);
    const sharePrice = Number(price);

    if (Number.isNaN(shareCount) || Number.isNaN(sharePrice)) {
      return 0;
    }

    return shareCount * sharePrice;
  }, [price, shares]);

  const resetExpenseFields = () => {
    setCategory("General");
    setAmount("");
    setNote("");
  };

  const resetAssetFields = () => {
    setAssetType("cash");
    setAssetName("");
    setAmount("");
    setInstitution("");
    setTicker("");
    setShares("");
    setPrice("");
    setAddress("");
    setMortgageBalance("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (mode === "expense") {
      const numericAmount = Number(amount);

      if (!category || !numericAmount || numericAmount <= 0) {
        return;
      }

      addTransaction({
        type: "expense",
        category,
        amount: numericAmount,
        note: note || undefined,
      });
      resetExpenseFields();
      return;
    }

    const numericValue = Number(amount);

    if (!assetName || !numericValue || numericValue <= 0) {
      return;
    }

    if (assetType === "cash") {
      addAsset({
        type: "cash",
        name: assetName,
        value: numericValue,
        institution: institution || "Checking Account",
      });
      resetAssetFields();
      return;
    }

    if (assetType === "equity") {
      const numericShares = Number(shares);
      const numericPrice = Number(price);
      const computedValue =
        numericShares > 0 && numericPrice > 0 ? numericShares * numericPrice : 0;

      addAsset({
        type: "equity",
        name: assetName,
        value: computedValue || numericValue,
        ticker: ticker.toUpperCase() || "N/A",
        shares: numericShares || 0,
        price: numericPrice || 0,
      });
      resetAssetFields();
      return;
    }

    addAsset({
      type: "real_estate",
      name: assetName,
      value: numericValue,
      address: address || "Unknown address",
      mortgageBalance: Number(mortgageBalance) || undefined,
    });
    resetAssetFields();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-[0_10px_24px_-18px_rgba(15,23,42,0.6)]"
    >
      <header className="mb-4 flex items-center gap-2">
        <PlusCircle className="h-4 w-4 text-indigo-600" />
        <h3 className="text-sm font-semibold text-slate-900">
          {mode === "expense" ? "Add Expense" : "Add Asset"}
        </h3>
      </header>

      {mode === "expense" ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-indigo-500 placeholder:text-slate-400 focus:ring-2"
            placeholder="Category"
            required
          />
          <input
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-indigo-500 placeholder:text-slate-400 focus:ring-2"
            placeholder="Amount"
            type="number"
            min={1}
            step="0.01"
            required
          />
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-indigo-500 placeholder:text-slate-400 focus:ring-2 sm:col-span-3"
            placeholder="Note (optional)"
          />
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <select
            value={assetType}
            onChange={(event) => setAssetType(event.target.value as AssetType)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-indigo-500 focus:ring-2"
          >
            <option value="cash">Cash</option>
            <option value="equity">Equity</option>
            <option value="real_estate">Real Estate</option>
          </select>
          <input
            value={assetName}
            onChange={(event) => setAssetName(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-indigo-500 placeholder:text-slate-400 focus:ring-2"
            placeholder="Asset Name"
            required
          />
          <input
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-indigo-500 placeholder:text-slate-400 focus:ring-2"
            placeholder="Current Value"
            type="number"
            min={1}
            step="0.01"
            required
          />

          {assetType === "cash" && (
            <input
              value={institution}
              onChange={(event) => setInstitution(event.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-indigo-500 placeholder:text-slate-400 focus:ring-2"
              placeholder="Institution"
            />
          )}

          {assetType === "equity" && (
            <>
              <input
                value={ticker}
                onChange={(event) => setTicker(event.target.value)}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm uppercase outline-none ring-indigo-500 placeholder:text-slate-400 focus:ring-2"
                placeholder="Ticker (e.g. VOO)"
              />
              <input
                value={shares}
                onChange={(event) => setShares(event.target.value)}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-indigo-500 placeholder:text-slate-400 focus:ring-2"
                type="number"
                min={0}
                step="0.01"
                placeholder="Shares"
              />
              <input
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-indigo-500 placeholder:text-slate-400 focus:ring-2"
                type="number"
                min={0}
                step="0.01"
                placeholder="Price"
              />
              <p className="self-center text-xs text-slate-500">
                Computed: ${equityValue.toFixed(2)}
              </p>
            </>
          )}

          {assetType === "real_estate" && (
            <>
              <input
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-indigo-500 placeholder:text-slate-400 focus:ring-2 sm:col-span-2"
                placeholder="Property Address"
              />
              <input
                value={mortgageBalance}
                onChange={(event) => setMortgageBalance(event.target.value)}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-indigo-500 placeholder:text-slate-400 focus:ring-2"
                placeholder="Mortgage Balance (optional)"
                type="number"
                min={0}
                step="0.01"
              />
            </>
          )}
        </div>
      )}

      <button
        type="submit"
        className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
      >
        <PlusCircle className="h-4 w-4" />
        Add Entry
      </button>
    </form>
  );
}
