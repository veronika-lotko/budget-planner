import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { FamilyMember, MonthlyFoodData, WeeklyFood } from '@/types';
import { generateId } from '@/utils';

interface FoodTrackerState {
  familyMembers: FamilyMember[];
  monthlyData: MonthlyFoodData[];
  currentMonth: string;
}

const createMonthId = (year: number, month: number) =>
  `${year}-${String(month).padStart(2, '0')}`;

const now = new Date();
const currentMonthId = createMonthId(now.getFullYear(), now.getMonth() + 1);

const createEmptyWeeklyData = (weeklyBudget: number): WeeklyFood[] => [
  { week: 1, spent: 0, remaining: weeklyBudget },
  { week: 2, spent: 0, remaining: weeklyBudget },
  { week: 3, spent: 0, remaining: weeklyBudget },
  { week: 4, spent: 0, remaining: weeklyBudget },
];

const initialState: FoodTrackerState = {
  currentMonth: currentMonthId,
  familyMembers: [
    { id: 'member-1', name: 'User 1', weeklyBudget: 55, color: '#ec4899' },
    { id: 'member-2', name: 'User 2', weeklyBudget: 55, color: '#3b82f6' },
  ],
  monthlyData: [
    {
      memberId: 'member-1',
      monthId: '2026-01',
      weeklyData: [
        { week: 1, spent: 15, remaining: 40 },
        { week: 2, spent: 0, remaining: 55 },
        { week: 3, spent: 0, remaining: 55 },
        { week: 4, spent: 0, remaining: 55 },
      ],
      totalBudget: 220,
      totalSpent: 15,
      totalRemaining: 205,
    },
    {
      memberId: 'member-2',
      monthId: '2026-01',
      weeklyData: [
        { week: 1, spent: 0, remaining: 55 },
        { week: 2, spent: 0, remaining: 55 },
        { week: 3, spent: 0, remaining: 55 },
        { week: 4, spent: 0, remaining: 55 },
      ],
      totalBudget: 220,
      totalSpent: 0,
      totalRemaining: 220,
    },
  ],
};

const recalculateTotals = (data: MonthlyFoodData, weeklyBudget: number) => {
  data.totalSpent = data.weeklyData.reduce((sum, w) => sum + w.spent, 0);
  data.totalBudget = weeklyBudget * data.weeklyData.length;
  data.totalRemaining = data.totalBudget - data.totalSpent;

  // Recalculate remaining for each week
  data.weeklyData.forEach((week) => {
    week.remaining = weeklyBudget - week.spent;
  });
};

const foodTrackerSlice = createSlice({
  name: 'foodTracker',
  initialState,
  reducers: {
    setFoodCurrentMonth: (state, action: PayloadAction<string>) => {
      state.currentMonth = action.payload;
    },

    addFamilyMember: (
      state,
      action: PayloadAction<Omit<FamilyMember, 'id'>>
    ) => {
      const newMember: FamilyMember = {
        ...action.payload,
        id: generateId(),
      };
      state.familyMembers.push(newMember);
    },

    updateFamilyMember: (state, action: PayloadAction<FamilyMember>) => {
      const index = state.familyMembers.findIndex(
        (m) => m.id === action.payload.id
      );
      if (index !== -1) {
        state.familyMembers[index] = action.payload;
      }
    },

    removeFamilyMember: (state, action: PayloadAction<string>) => {
      state.familyMembers = state.familyMembers.filter(
        (m) => m.id !== action.payload
      );
      state.monthlyData = state.monthlyData.filter(
        (d) => d.memberId !== action.payload
      );
    },

    updateWeeklySpent: (
      state,
      action: PayloadAction<{
        memberId: string;
        monthId: string;
        week: number;
        spent: number;
      }>
    ) => {
      const { memberId, monthId, week, spent } = action.payload;

      let data = state.monthlyData.find(
        (d) => d.memberId === memberId && d.monthId === monthId
      );

      if (!data) {
        const member = state.familyMembers.find((m) => m.id === memberId);
        if (!member) return;

        data = {
          memberId,
          monthId,
          weeklyData: createEmptyWeeklyData(member.weeklyBudget),
          totalBudget: member.weeklyBudget * 4,
          totalSpent: 0,
          totalRemaining: member.weeklyBudget * 4,
        };
        state.monthlyData.push(data);
      }

      const weekData = data.weeklyData.find((w) => w.week === week);
      if (weekData) {
        weekData.spent = spent;

        const member = state.familyMembers.find((m) => m.id === memberId);
        if (member) {
          recalculateTotals(data, member.weeklyBudget);
        }
      }
    },

    initializeMonthData: (
      state,
      action: PayloadAction<{ monthId: string }>
    ) => {
      const { monthId } = action.payload;

      state.familyMembers.forEach((member) => {
        const exists = state.monthlyData.find(
          (d) => d.memberId === member.id && d.monthId === monthId
        );

        if (!exists) {
          state.monthlyData.push({
            memberId: member.id,
            monthId,
            weeklyData: createEmptyWeeklyData(member.weeklyBudget),
            totalBudget: member.weeklyBudget * 4,
            totalSpent: 0,
            totalRemaining: member.weeklyBudget * 4,
          });
        }
      });
    },

    updateMemberWeeklyBudget: (
      state,
      action: PayloadAction<{ memberId: string; weeklyBudget: number }>
    ) => {
      const { memberId, weeklyBudget } = action.payload;

      const member = state.familyMembers.find((m) => m.id === memberId);
      if (member) {
        member.weeklyBudget = weeklyBudget;

        state.monthlyData
          .filter((d) => d.memberId === memberId)
          .forEach((data) => {
            recalculateTotals(data, weeklyBudget);
          });
      }
    },
  },
});

export const {
  setFoodCurrentMonth,
  addFamilyMember,
  updateFamilyMember,
  removeFamilyMember,
  updateWeeklySpent,
  initializeMonthData,
  updateMemberWeeklyBudget,
} = foodTrackerSlice.actions;

export default foodTrackerSlice.reducer;
