"use client";

import { useState } from "react";
import { useAppDispatch } from "@/store";
import { updateWeeklySpent } from "@/store/slices/foodTrackerSlice";
import type { FamilyMember, MonthlyFoodData, WeeklyFood } from "@/types";

interface WeeklyFoodTableProps {
  member: FamilyMember;
  monthId: string;
  data: MonthlyFoodData | undefined;
}

export const WeeklyFoodTable = ({ member, monthId, data }: WeeklyFoodTableProps) => {
  const dispatch = useAppDispatch();
  const [editingWeek, setEditingWeek] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");

  const weeklyData: WeeklyFood[] = data?.weeklyData || [
    { week: 1, spent: 0, remaining: member.weeklyBudget },
    { week: 2, spent: 0, remaining: member.weeklyBudget },
    { week: 3, spent: 0, remaining: member.weeklyBudget },
    { week: 4, spent: 0, remaining: member.weeklyBudget },
  ];

  const totalRemaining = data?.totalRemaining ?? member.weeklyBudget * 4;

  const handleStartEdit = (week: number, currentSpent: number) => {
    setEditingWeek(week);
    setEditValue(currentSpent > 0 ? currentSpent.toString() : "");
  };

  const handleSaveEdit = (week: number) => {
    const spent = parseFloat(editValue) || 0;
    dispatch(
      updateWeeklySpent({
        memberId: member.id,
        monthId,
        week,
        spent,
      })
    );
    setEditingWeek(null);
    setEditValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent, week: number) => {
    if (e.key === "Enter") {
      handleSaveEdit(week);
    }
    if (e.key === "Escape") {
      setEditingWeek(null);
      setEditValue("");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Per week:</span>
            <span className="font-semibold text-gray-900">{member.weeklyBudget}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-sm text-gray-500">Remaining for food:</span>
          <span className="font-semibold text-gray-900">€</span>
          <span className="font-semibold text-gray-900">
            {totalRemaining.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
          </span>
          <span className="font-medium ml-2" style={{ color: member.color }}>
            {member.name}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-purple-100">
              <th className="px-4 py-2 text-left">
                <span className="text-xs font-medium text-gray-500">€</span>
                <span className="ml-2 font-semibold text-gray-900">
                  {data?.totalSpent?.toLocaleString("de-DE", { minimumFractionDigits: 2 }) || "0,00"}
                </span>
              </th>
              <th className="px-4 py-2 text-center">
                <span className="text-xs font-semibold text-purple-600">Week</span>
              </th>
              <th className="px-4 py-2 text-center">
                <span className="text-xs font-semibold text-purple-600">Food</span>
              </th>
              <th className="px-4 py-2 text-center">
                <span className="text-xs font-medium text-gray-400">Exp</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {weeklyData.map((week) => (
              <tr key={week.week} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-4 py-3"></td>
                <td className="px-4 py-3 text-center text-gray-600">{week.week} week</td>
                <td className="px-4 py-3 text-center">
                  {editingWeek === week.week ? (
                    <div className="flex items-center justify-center gap-1">
                      <span className="text-gray-400">€</span>
                      <input
                        type="number"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, week.week)}
                        onBlur={() => handleSaveEdit(week.week)}
                        className="w-16 px-2 py-1 text-center border border-blue-500 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        autoFocus
                        placeholder="0"
                      />
                    </div>
                  ) : (
                    <button
                      onClick={() => handleStartEdit(week.week, week.spent)}
                      className="text-gray-600 hover:bg-gray-100 px-3 py-1 rounded transition-colors"
                    >
                      <span className="text-gray-400 mr-1">€</span>
                      {week.spent > 0 ? week.spent.toLocaleString("de-DE", { minimumFractionDigits: 2 }) : "-"}
                    </button>
                  )}
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="text-gray-400 mr-1">€</span>
                  <span className="text-gray-600">
                    {week.remaining.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
