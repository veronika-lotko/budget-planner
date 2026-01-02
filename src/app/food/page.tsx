"use client";

import { useAppSelector, useAppDispatch } from "@/store";
import { setFoodCurrentMonth, initializeMonthData } from "@/store/slices/foodTrackerSlice";
import { MonthSelector } from "@/components/common";
import { WeeklyFoodTable, FamilyMembersList } from "@/components/food";

export default function FoodTrackerPage() {
  const dispatch = useAppDispatch();
  const { familyMembers, monthlyData, currentMonth } = useAppSelector((state) => state.foodTracker);

  const [year, month] = currentMonth.split("-").map(Number);

  const handleMonthChange = (newYear: number, newMonth: number) => {
    const monthId = `${newYear}-${String(newMonth).padStart(2, "0")}`;
    dispatch(setFoodCurrentMonth(monthId));
    dispatch(initializeMonthData({ monthId }));
  };

  const getMemberData = (memberId: string) => {
    return monthlyData.find((d) => d.memberId === memberId && d.monthId === currentMonth);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <MonthSelector currentMonth={month} currentYear={year} onChange={handleMonthChange} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div>
          <FamilyMembersList members={familyMembers} />
        </div>

        <div className="lg:col-span-2 space-y-6">
          {familyMembers.map((member) => (
            <WeeklyFoodTable key={member.id} member={member} monthId={currentMonth} data={getMemberData(member.id)} />
          ))}

          {familyMembers.length === 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center text-gray-500">
              <p>No family members added yet.</p>
              <p className="text-sm mt-2">Add a family member to start tracking food expenses.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
