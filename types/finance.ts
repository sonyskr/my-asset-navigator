export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  type: TransactionType;
  category: string;
  amount: number;
  date: string;
  note?: string;
}

interface BaseAsset {
  id: string;
  name: string;
  value: number;
  updatedAt: string;
  changePct?: number;
}

export interface CashAsset extends BaseAsset {
  type: "cash";
  institution: string;
}

export interface EquityAsset extends BaseAsset {
  type: "equity";
  ticker: string;
  shares: number;
  price: number;
}

export interface RealEstateAsset extends BaseAsset {
  type: "real_estate";
  address: string;
  mortgageBalance?: number;
}

export type Asset = CashAsset | EquityAsset | RealEstateAsset;
export type AssetType = Asset["type"];

export type LiabilityType = "mortgage" | "loan" | "credit_card";

export interface Liability {
  id: string;
  name: string;
  type: LiabilityType;
  balance: number;
  interestRate: number;
  monthlyPayment: number;
}

export interface Goal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
}
