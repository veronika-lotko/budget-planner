"use client";

import { useState } from "react";
import { useAppDispatch } from "@/store";
import { addIncome, updateIncome, removeIncome } from "@/store/slices/budgetSlice";
import type { IncomeItem } from "@/types";

interface IncomesListProps {
  incomes: IncomeItem[];
  monthId: string;
}

export const IncomesList = ({ incomes, monthId }: IncomesListProps) => {
  const dispatch = useAppDispatch();
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editAmount, setEditAmount] = useState("");

  const sortedIncomes = [...incomes].sort((a, b) => a.order - b.order);

  const totalIncome = incomes.reduce((sum, inc) => sum + inc.amount, 0);

  const handleAddIncome = () => {
    if (!newName.trim() || !newAmount) return;

    dispatch(
      addIncome({
        monthId,
        income: {
          name: newName.trim(),
          amount: parseFloat(newAmount) || 0,
        },
      })
    );

    setNewName("");
    setNewAmount("");
    setIsAdding(false);
  };

  const handleStartEdit = (income: IncomeItem) => {
    setEditingId(income.id);
    setEditName(income.name);
    setEditAmount(income.amount.toString());
  };

  const handleSaveEdit = (income: IncomeItem) => {
    dispatch(
      updateIncome({
        monthId,
        income: {
          ...income,
          name: editName.trim(),
          amount: parseFloat(editAmount) || 0,
        },
      })
    );
    setEditingId(null);
  };

  const handleDelete = (incomeId: string) => {
    if (confirm("Are you sure you want to delete this income?")) {
      dispatch(removeIncome({ monthId, incomeId }));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === "Enter") {
      action();
    }
    if (e.key === "Escape") {
      setIsAdding(false);
      setEditingId(null);
      setNewName("");
      setNewAmount("");
    }
  };

  return (
    <div className="bg-background-card rounded-xl shadow-sm border border-border p-4 hover:shadow-md transition-shadow">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground-muted uppercase tracking-wide">Monthly Income</h3>
      </div>

      <div className="space-y-1">
        {sortedIncomes.map((income) => (
          <div key={income.id}>
            {editingId === income.id ? (
              <div className="flex items-center gap-2 py-2 px-3 bg-secondary-light rounded-lg">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, () => handleSaveEdit(income))}
                  className="flex-1 px-2 py-1.5 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent text-sm"
                  autoFocus
                />
                <div className="relative">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-foreground-subtle text-sm">€</span>
                  <input
                    type="number"
                    value={editAmount}
                    onChange={(e) => setEditAmount(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, () => handleSaveEdit(income))}
                    className="w-28 pl-6 pr-2 py-1.5 border border-border rounded-md text-right focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent text-sm"
                  />
                </div>
                <button
                  onClick={() => handleSaveEdit(income)}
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
                  onClick={() => setEditingId(null)}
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
              <div className="flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-income-light transition-all duration-150">
                <div className="w-2.5 h-2.5 rounded-full bg-income flex-shrink-0"></div>

                <span className="flex-1 text-foreground font-medium">{income.name}</span>

                <span className="font-semibold text-income tabular-nums min-w-[100px] text-right">
                  €{income.amount.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
                </span>

                <div className="flex items-center gap-1 ml-2">
                  <button
                    onClick={() => handleStartEdit(income)}
                    className="p-1.5 text-foreground-subtle hover:text-secondary hover:bg-secondary-light rounded-md transition-all duration-150 hover:scale-110 active:scale-95"
                    title="Edit"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(income.id)}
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
            )}
          </div>
        ))}

        {isAdding ? (
          <div className="flex items-center gap-2 py-2 px-3 bg-income-light rounded-lg mt-2">
            <input
              type="text"
              placeholder="Income source name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, handleAddIncome)}
              className="flex-1 px-2 py-1.5 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-income focus:border-transparent text-sm"
              autoFocus
            />
            <div className="relative">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-foreground-subtle text-sm">€</span>
              <input
                type="number"
                placeholder="0.00"
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, handleAddIncome)}
                className="w-28 pl-6 pr-2 py-1.5 border border-border rounded-md text-right focus:outline-none focus:ring-2 focus:ring-income focus:border-transparent text-sm"
              />
            </div>
            <button
              onClick={handleAddIncome}
              className="p-1.5 text-income hover:bg-primary-light rounded-md transition-all hover:scale-105 active:scale-95"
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
            className="flex items-center gap-2 w-full py-2.5 px-3 text-foreground-muted hover:text-income hover:bg-income-light rounded-lg transition-all duration-150 mt-2 font-medium"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                clipRule="evenodd"
              />
            </svg>
            Add income source
          </button>
        )}
      </div>

      {incomes.length > 0 && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <span className="font-semibold text-foreground-muted">Total Income</span>
          <span className="text-lg font-bold text-income">
            € {totalIncome.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
          </span>
        </div>
      )}
    </div>
  );
};
