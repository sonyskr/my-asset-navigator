"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BadgeDollarSign,
  ChartNoAxesCombined,
  CircleDollarSign,
  Target,
} from "lucide-react";

const navItems = [
  { href: "/overview", label: "Overview", icon: ChartNoAxesCombined },
  { href: "/transactions", label: "Transactions", icon: CircleDollarSign },
  { href: "/assets", label: "Assets", icon: BadgeDollarSign },
  { href: "/goals", label: "Goals", icon: Target },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200/70 bg-white/85 px-5 py-6 backdrop-blur md:block">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
          Personal Wealth
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
          Asset Navigator
        </h1>
        <nav className="mt-8 space-y-2">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-slate-900 text-white shadow-md"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 px-4 py-3 backdrop-blur md:hidden">
        <nav className="flex items-center gap-2 overflow-x-auto">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
