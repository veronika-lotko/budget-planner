"use client";

import { useMemo } from "react";
import { useAppSelector, useAppDispatch } from "@/store";
import { setCurrentMonth, createMonthBudget } from "@/store/slices/budgetSlice";
import { MonthSelector } from "@/components/common";
import { SummaryCards, IncomesList, ExpensesList } from "@/components/budget";
import type { BudgetSummary } from "@/types";

export default function MonthlyBudgetPage() {
  const dispatch = useAppDispatch();
  const { budgets, currentMonth } = useAppSelector((state) => state.budget);

  const [year, month] = currentMonth.split("-").map(Number);

  const currentBudget = useMemo(() => {
    return budgets.find((b) => b.id === currentMonth);
  }, [budgets, currentMonth]);

  const summary: BudgetSummary = useMemo(() => {
    const totalIncome = currentBudget?.incomes.reduce((sum, i) => sum + i.amount, 0) || 0;
    const totalExpenses = currentBudget?.expenses.reduce((sum, e) => sum + e.amount, 0) || 0;
    return {
      totalIncome,
      totalExpenses,
      cashBalance: totalIncome - totalExpenses,
    };
  }, [currentBudget]);

  const handleMonthChange = (newYear: number, newMonth: number) => {
    const monthId = `${newYear}-${String(newMonth).padStart(2, "0")}`;

    const exists = budgets.find((b) => b.id === monthId);
    if (!exists) {
      dispatch(createMonthBudget({ year: newYear, month: newMonth, copyFromMonthId: currentMonth }));
    }

    dispatch(setCurrentMonth(monthId));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <MonthSelector currentMonth={month} currentYear={year} onChange={handleMonthChange} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <IncomesList incomes={currentBudget?.incomes || []} monthId={currentMonth} />
          <ExpensesList expenses={currentBudget?.expenses || []} monthId={currentMonth} />
        </div>

        <div>
          <SummaryCards summary={summary} />
        </div>
      </div>
    </div>
  );
}
