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
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-600">Monthly Income</h3>
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span>ITEM</span>
          <span>AMOUNT</span>
        </div>
      </div>

      <div className="space-y-1">
        {sortedIncomes.map((income) => (
          <div key={income.id}>
            {editingId === income.id ? (
              <div className="flex items-center gap-2 py-2 px-3 bg-blue-50 rounded-lg">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, () => handleSaveEdit(income))}
                  className="flex-1 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  autoFocus
                />
                <span className="text-gray-400">€</span>
                <input
                  type="number"
                  value={editAmount}
                  onChange={(e) => setEditAmount(e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, () => handleSaveEdit(income))}
                  className="w-24 px-2 py-1 border border-gray-300 rounded text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={() => handleSaveEdit(income)}
                  className="p-1 text-green-600 hover:bg-green-100 rounded"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                <button onClick={() => setEditingId(null)} className="p-1 text-gray-400 hover:bg-gray-100 rounded">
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
              <div className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-green-50 transition-colors group">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>

                <span className="flex-1 text-gray-900">{income.name}</span>

                <span className="text-gray-400 mr-1">€</span>
                <span className="w-20 text-right font-medium text-green-600">
                  {income.amount.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
                </span>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleStartEdit(income)}
                    className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded"
                    title="Edit"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(income.id)}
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
            )}
          </div>
        ))}

        {isAdding ? (
          <div className="flex items-center gap-2 py-2 px-3 bg-green-50 rounded-lg mt-2">
            <input
              type="text"
              placeholder="Income source name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, handleAddIncome)}
              className="flex-1 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              autoFocus
            />
            <span className="text-gray-400">€</span>
            <input
              type="number"
              placeholder="0.00"
              value={newAmount}
              onChange={(e) => setNewAmount(e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, handleAddIncome)}
              className="w-24 px-2 py-1 border border-gray-300 rounded text-right focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button onClick={handleAddIncome} className="p-1 text-green-600 hover:bg-green-100 rounded">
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
            className="flex items-center gap-2 w-full py-2 px-3 text-gray-500 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors mt-2"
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
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <span className="font-medium text-gray-600">Total Income</span>
          <span className="text-lg font-bold text-green-600">
            € {totalIncome.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
          </span>
        </div>
      )}
    </div>
  );
};
