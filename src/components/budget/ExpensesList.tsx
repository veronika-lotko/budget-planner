"use client";

import { useState } from "react";
import { useAppDispatch } from "@/store";
import { addExpense } from "@/store/slices/budgetSlice";
import type { PlannedExpense } from "@/types";
import { ExpenseItem } from "./ExpenseItem";

interface ExpensesListProps {
  expenses: PlannedExpense[];
  monthId: string;
}

export const ExpensesList = ({ expenses, monthId }: ExpensesListProps) => {
  const dispatch = useAppDispatch();
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newAmount, setNewAmount] = useState("");

  const sortedExpenses = [...expenses].sort((a, b) => a.order - b.order);

  const handleAddExpense = () => {
    if (!newName.trim() || !newAmount) return;

    dispatch(
      addExpense({
        monthId,
        expense: {
          name: newName.trim(),
          amount: parseFloat(newAmount) || 0,
          isCompleted: false,
        },
      })
    );

    setNewName("");
    setNewAmount("");
    setIsAdding(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddExpense();
    }
    if (e.key === "Escape") {
      setNewName("");
      setNewAmount("");
      setIsAdding(false);
    }
  };

  return (
    <div className="bg-background-card rounded-xl shadow-sm border border-border p-4 hover:shadow-md transition-shadow">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground-muted uppercase tracking-wide">Monthly Expenses</h3>
      </div>

      <div className="space-y-1">
        {sortedExpenses.map((expense) => (
          <ExpenseItem key={expense.id} expense={expense} monthId={monthId} />
        ))}

        {isAdding ? (
          <div className="flex items-center gap-2 py-2 px-3 bg-expense-light rounded-lg mt-2">
            <input
              type="text"
              placeholder="Expense name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 px-2 py-1.5 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-expense focus:border-transparent text-sm"
              autoFocus
            />
            <div className="relative">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-foreground-subtle text-sm">€</span>
              <input
                type="number"
                placeholder="0.00"
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-28 pl-6 pr-2 py-1.5 border border-border rounded-md text-right focus:outline-none focus:ring-2 focus:ring-expense focus:border-transparent text-sm"
              />
            </div>
            <button
              onClick={handleAddExpense}
              className="p-1.5 text-primary hover:bg-primary-light rounded-md transition-all hover:scale-105 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <button
              onClick={() => {
                setNewName("");
                setNewAmount("");
                setIsAdding(false);
              }}
              className="p-1.5 text-foreground-subtle hover:bg-background-hover rounded-md transition-all hover:scale-105 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 w-full py-2.5 px-3 text-foreground-muted hover:text-expense hover:bg-expense-light rounded-lg transition-all duration-150 mt-2 font-medium"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                clipRule="evenodd"
              />
            </svg>
            Add expense
          </button>
        )}
      </div>

      <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border text-xs text-foreground-muted">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-expense-completed-light rounded"></div>
          <span>Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-background-card border border-border rounded"></div>
          <span>Planned</span>
        </div>
      </div>
    </div>
  );
};
