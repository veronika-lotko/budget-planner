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
      <div className="flex items-center gap-2 py-2 px-3 bg-secondary-light rounded-lg">
        <input
          type="text"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 px-2 py-1.5 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent text-sm"
          autoFocus
        />
        <div className="relative">
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-foreground-subtle text-sm">€</span>
          <input
            type="number"
            value={editAmount}
            onChange={(e) => setEditAmount(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-28 pl-6 pr-2 py-1.5 border border-border rounded-md text-right focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent text-sm"
          />
        </div>
        <button
          onClick={handleSaveEdit}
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
            setEditName(expense.name);
            setEditAmount(expense.amount.toString());
            setIsEditing(false);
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
    );
  }

  return (
    <div
      className={cn(
        "flex items-center gap-3 py-2.5 px-3 rounded-lg transition-all duration-150",
        expense.isCompleted ? "bg-expense-completed-light" : "hover:bg-background-hover"
      )}
    >
      <button
        onClick={handleToggle}
        className={cn(
          "w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-150 flex-shrink-0 hover:scale-110 active:scale-95",
          expense.isCompleted ? "bg-primary border-primary text-white" : "border-border-hover hover:border-primary"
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

      <span className={cn("flex-1 font-medium", expense.isCompleted ? "text-expense-completed" : "text-foreground")}>
        {expense.name}
      </span>

      <span
        className={cn(
          "font-semibold tabular-nums min-w-[100px] text-right",
          expense.isCompleted ? "text-expense-completed" : "text-foreground"
        )}
      >
        €{expense.amount.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
      </span>

      <div className="flex items-center gap-1 ml-2">
        <button
          onClick={() => setIsEditing(true)}
          className="p-1.5 text-foreground-subtle hover:text-secondary hover:bg-secondary-light rounded-md transition-all duration-150 hover:scale-110 active:scale-95"
          title="Edit"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
          </svg>
        </button>
        <button
          onClick={handleDelete}
          className="p-1.5 text-foreground-subtle hover:text-danger hover:bg-danger-light rounded-md transition-all duration-150 hover:scale-110 active:scale-95"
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
