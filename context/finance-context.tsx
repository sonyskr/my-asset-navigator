"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  initialAssets,
  initialGoals,
  initialLiabilities,
  initialTransactions,
} from "@/data/mock-finance";
import type {
  Asset,
  AssetType,
  Goal,
  Liability,
  Transaction,
} from "@/types/finance";

type NewTransactionInput = Omit<Transaction, "id" | "date"> & { date?: string };

type NewAssetInput =
  | {
      type: "cash";
      name: string;
      value: number;
      institution: string;
      changePct?: number;
    }
  | {
      type: "equity";
      name: string;
      value: number;
      ticker: string;
      shares: number;
      price: number;
      changePct?: number;
    }
  | {
      type: "real_estate";
      name: string;
      value: number;
      address: string;
      mortgageBalance?: number;
      changePct?: number;
    };

interface FinanceContextValue {
  transactions: Transaction[];
  assets: Asset[];
  liabilities: Liability[];
  goals: Goal[];
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
  assetAllocation: Record<AssetType, number>;
  addTransaction: (transaction: NewTransactionInput) => void;
  addAsset: (asset: NewAssetInput) => void;
}

const FinanceContext = createContext<FinanceContextValue | null>(null);

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);
  const [assets, setAssets] = useState<Asset[]>(initialAssets);
  const [liabilities] = useState<Liability[]>(initialLiabilities);
  const [goals] = useState<Goal[]>(initialGoals);

  const totals = useMemo(() => {
    const totalIncome = transactions
      .filter((transaction) => transaction.type === "income")
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    const totalExpenses = transactions
      .filter((transaction) => transaction.type === "expense")
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    const totalAssets = assets.reduce((sum, asset) => sum + asset.value, 0);
    const totalLiabilities = liabilities.reduce(
      (sum, liability) => sum + liability.balance,
      0,
    );

    return {
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses,
      totalAssets,
      totalLiabilities,
      netWorth: totalAssets - totalLiabilities,
    };
  }, [assets, liabilities, transactions]);

  const assetAllocation = useMemo(() => {
    const aggregate = assets.reduce<Record<AssetType, number>>(
      (summary, asset) => {
        summary[asset.type] += asset.value;
        return summary;
      },
      { cash: 0, equity: 0, real_estate: 0 },
    );

    if (totals.totalAssets === 0) {
      return aggregate;
    }

    return {
      cash: (aggregate.cash / totals.totalAssets) * 100,
      equity: (aggregate.equity / totals.totalAssets) * 100,
      real_estate: (aggregate.real_estate / totals.totalAssets) * 100,
    };
  }, [assets, totals.totalAssets]);

  const addTransaction = (transaction: NewTransactionInput) => {
    setTransactions((current) => [
      {
        ...transaction,
        id: crypto.randomUUID(),
        date: transaction.date ?? new Date().toISOString(),
      },
      ...current,
    ]);
  };

  const addAsset = (asset: NewAssetInput) => {
    setAssets((current) => [
      {
        ...asset,
        id: crypto.randomUUID(),
        updatedAt: new Date().toISOString(),
      },
      ...current,
    ]);
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        assets,
        liabilities,
        goals,
        ...totals,
        assetAllocation,
        addTransaction,
        addAsset,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);

  if (!context) {
    throw new Error("useFinance must be used within a FinanceProvider");
  }

  return context;
}
