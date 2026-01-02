"use client";

import { useState } from "react";
import { useAppDispatch } from "@/store";
import { toggleExpenseCompleted, removeExpense, updateExpense } from "@/store/slices/budgetSlice";
import type { PlannedExpense } from "@/types";
import { cn } from "@/utils";

interface ExpenseItemProps {
  expense: PlannedExpense;
  monthId: string;
}

export const ExpenseItem = ({ expense, monthId }: ExpenseItemProps) => {
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(expense.name);
  const [editAmount, setEditAmount] = useState(expense.amount.toString());

  const handleToggle = () => {
    dispatch(toggleExpenseCompleted({ monthId, expenseId: expense.id }));
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this expense?")) {
      dispatch(removeExpense({ monthId, expenseId: expense.id }));
    }
  };

  const handleSaveEdit = () => {
    dispatch(
      updateExpense({
        monthId,
        expense: {
          ...expense,
          name: editName,
          amount: parseFloat(editAmount) || 0,
        },
      })
    );
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSaveEdit();
    }
    if (e.key === "Escape") {
      setEditName(expense.name);
      setEditAmount(expense.amount.toString());
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <div className="flex items-center gap-2 py-2 px-3 bg-blue-50 rounded-lg">
        <input
          type="text"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          autoFocus
        />
        <span className="text-gray-400">€</span>
        <input
          type="number"
          value={editAmount}
          onChange={(e) => setEditAmount(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-24 px-2 py-1 border border-gray-300 rounded text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button onClick={handleSaveEdit} className="p-1 text-green-600 hover:bg-green-100 rounded">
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
            setEditName(expense.name);
            setEditAmount(expense.amount.toString());
            setIsEditing(false);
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
    );
  }

  return (
    <div
      className={cn(
        "flex items-center gap-3 py-2 px-3 rounded-lg transition-colors group",
        expense.isCompleted ? "bg-pink-50" : "hover:bg-gray-50"
      )}
    >
      <button
        onClick={handleToggle}
        className={cn(
          "w-5 h-5 rounded border-2 flex items-center justify-center transition-colors",
          expense.isCompleted ? "bg-green-500 border-green-500 text-white" : "border-gray-300 hover:border-gray-400"
        )}
      >
        {expense.isCompleted && (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </button>

      <span className={cn("flex-1", expense.isCompleted ? "text-teal-600" : "text-gray-900")}>{expense.name}</span>

      {/* Amount */}
      <span className="text-gray-400 mr-1">€</span>
      <span className={cn("w-20 text-right font-medium", expense.isCompleted ? "text-teal-600" : "text-gray-900")}>
        {expense.amount.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
      </span>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => setIsEditing(true)}
          className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded"
          title="Edit"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
          </svg>
        </button>
        <button
          onClick={handleDelete}
          className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
          title="Delete"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};
