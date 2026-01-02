"use client";
import type { BudgetSummary } from "@/types";

interface SummaryCardsProps {
  summary: BudgetSummary;
}

export const SummaryCards = ({ summary }: SummaryCardsProps) => {
  const { totalIncome, totalExpenses, cashBalance } = summary;

  return (
    <div className="bg-gray-100 rounded-xl p-6 space-y-4">
      <h3 className="text-center text-sm font-semibold text-gray-600 uppercase tracking-wide">Summary</h3>

      <div className="text-center">
        <p className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-1">Total Monthly Income</p>
        <p className="text-3xl font-bold text-gray-900">
          € {totalIncome.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
        </p>
      </div>

      <div className="text-center">
        <p className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-1">Total Monthly Expenses</p>
        <p className="text-3xl font-bold text-gray-900">
          € {totalExpenses.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
        </p>
      </div>

      <div className="border-t border-gray-300 pt-4">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide text-center mb-1">Savings</p>
      </div>

      <div className="text-center">
        <p className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-1">Cash Balance</p>
        <p className={`text-3xl font-bold ${cashBalance >= 0 ? "text-green-600" : "text-red-600"}`}>
          € {cashBalance.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
        </p>
      </div>
    </div>
  );
};
