import type { Asset, Goal, Liability, Transaction } from "@/types/finance";

export const initialTransactions: Transaction[] = [
  {
    id: "txn-1",
    type: "income",
    category: "Salary",
    amount: 6800,
    date: "2026-02-01",
    note: "Primary paycheck",
  },
  {
    id: "txn-2",
    type: "income",
    category: "Freelance",
    amount: 950,
    date: "2026-02-05",
    note: "Design consulting",
  },
  {
    id: "txn-3",
    type: "expense",
    category: "Housing",
    amount: 1900,
    date: "2026-02-03",
    note: "Rent",
  },
  {
    id: "txn-4",
    type: "expense",
    category: "Groceries",
    amount: 420,
    date: "2026-02-06",
  },
  {
    id: "txn-5",
    type: "expense",
    category: "Transportation",
    amount: 165,
    date: "2026-02-08",
  },
  {
    id: "txn-6",
    type: "expense",
    category: "Utilities",
    amount: 210,
    date: "2026-02-10",
  },
];

export const initialAssets: Asset[] = [
  {
    id: "asset-1",
    type: "cash",
    name: "Emergency Fund",
    institution: "Ally Bank",
    value: 18000,
    updatedAt: "2026-02-12",
    changePct: 0.4,
  },
  {
    id: "asset-2",
    type: "equity",
    name: "US Equity Portfolio",
    ticker: "VOO",
    shares: 95,
    price: 490,
    value: 46550,
    updatedAt: "2026-02-12",
    changePct: 2.1,
  },
  {
    id: "asset-3",
    type: "real_estate",
    name: "Primary Home",
    address: "410 Cedar Ave, Austin, TX",
    value: 410000,
    mortgageBalance: 260000,
    updatedAt: "2026-02-12",
    changePct: 1.3,
  },
];

export const initialLiabilities: Liability[] = [
  {
    id: "liability-1",
    name: "Home Mortgage",
    type: "mortgage",
    balance: 260000,
    interestRate: 5.1,
    monthlyPayment: 2025,
  },
  {
    id: "liability-2",
    name: "Car Loan",
    type: "loan",
    balance: 14800,
    interestRate: 4.7,
    monthlyPayment: 420,
  },
];

export const initialGoals: Goal[] = [
  {
    id: "goal-1",
    title: "Emergency Fund: 12 months",
    targetAmount: 30000,
    currentAmount: 18000,
    targetDate: "2026-12-31",
  },
  {
    id: "goal-2",
    title: "Down payment for rental property",
    targetAmount: 120000,
    currentAmount: 42500,
    targetDate: "2028-03-31",
  },
  {
    id: "goal-3",
    title: "Brokerage account milestone",
    targetAmount: 75000,
    currentAmount: 46550,
    targetDate: "2027-06-30",
  },
];
