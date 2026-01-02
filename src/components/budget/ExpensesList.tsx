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
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-600">Monthly Expenses</h3>
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span>ITEM</span>
          <span>AMOUNT</span>
        </div>
      </div>

      <div className="space-y-1">
        {sortedExpenses.map((expense) => (
          <ExpenseItem key={expense.id} expense={expense} monthId={monthId} />
        ))}

        {isAdding ? (
          <div className="flex items-center gap-2 py-2 px-3 bg-green-50 rounded-lg mt-2">
            <input
              type="text"
              placeholder="Expense name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              autoFocus
            />
            <span className="text-gray-400">€</span>
            <input
              type="number"
              placeholder="0.00"
              value={newAmount}
              onChange={(e) => setNewAmount(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-24 px-2 py-1 border border-gray-300 rounded text-right focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button onClick={handleAddExpense} className="p-1 text-green-600 hover:bg-green-100 rounded">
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
              className="p-1 text-gray-400 hover:bg-gray-100 rounded"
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
            className="flex items-center gap-2 w-full py-2 px-3 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-colors mt-2"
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

      <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-100 text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-pink-100 rounded"></div>
          <span>Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-white border border-gray-200 rounded"></div>
          <span>Planned</span>
        </div>
      </div>
    </div>
  );
};
