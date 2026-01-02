import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { MonthlyBudget, PlannedExpense, IncomeItem } from '@/types';
import { generateId } from '@/utils';

interface BudgetState {
  budgets: MonthlyBudget[];
  currentMonth: string;
}

const createMonthId = (year: number, month: number) =>
  `${year}-${String(month).padStart(2, '0')}`;

const now = new Date();
const currentMonthId = createMonthId(now.getFullYear(), now.getMonth() + 1);

const initialState: BudgetState = {
  currentMonth: currentMonthId,
  budgets: [
    {
      id: '2026-01',
      year: 2026,
      month: 1,
      incomes: [
        { id: 'inc-1', name: 'Salary', amount: 0, order: 1 },
      ],
      expenses: [
        { id: '1', name: 'Example Expense', amount: 450, isCompleted: true, order: 1 },
        { id: '2', name: 'Example Expense 2', amount: 15, isCompleted: false, order: 2 },

      ],
    },
  ],
};

const budgetSlice = createSlice({
  name: 'budget',
  initialState,
  reducers: {
    setCurrentMonth: (state, action: PayloadAction<string>) => {
      state.currentMonth = action.payload;
    },

    addIncome: (
      state,
      action: PayloadAction<{ monthId: string; income: Omit<IncomeItem, 'id' | 'order'> }>
    ) => {
      const budget = state.budgets.find((b) => b.id === action.payload.monthId);
      if (budget) {
        const maxOrder = Math.max(...budget.incomes.map((i) => i.order), 0);
        budget.incomes.push({
          ...action.payload.income,
          id: generateId(),
          order: maxOrder + 1,
        });
      }
    },

    updateIncome: (
      state,
      action: PayloadAction<{ monthId: string; income: IncomeItem }>
    ) => {
      const budget = state.budgets.find((b) => b.id === action.payload.monthId);
      if (budget) {
        const index = budget.incomes.findIndex(
          (i) => i.id === action.payload.income.id
        );
        if (index !== -1) {
          budget.incomes[index] = action.payload.income;
        }
      }
    },

    removeIncome: (
      state,
      action: PayloadAction<{ monthId: string; incomeId: string }>
    ) => {
      const budget = state.budgets.find((b) => b.id === action.payload.monthId);
      if (budget) {
        budget.incomes = budget.incomes.filter(
          (i) => i.id !== action.payload.incomeId
        );
      }
    },

    addExpense: (
      state,
      action: PayloadAction<{ monthId: string; expense: Omit<PlannedExpense, 'id' | 'order'> }>
    ) => {
      const budget = state.budgets.find((b) => b.id === action.payload.monthId);
      if (budget) {
        const maxOrder = Math.max(...budget.expenses.map((e) => e.order), 0);
        budget.expenses.push({
          ...action.payload.expense,
          id: generateId(),
          order: maxOrder + 1,
        });
      }
    },

    updateExpense: (
      state,
      action: PayloadAction<{ monthId: string; expense: PlannedExpense }>
    ) => {
      const budget = state.budgets.find((b) => b.id === action.payload.monthId);
      if (budget) {
        const index = budget.expenses.findIndex(
          (e) => e.id === action.payload.expense.id
        );
        if (index !== -1) {
          budget.expenses[index] = action.payload.expense;
        }
      }
    },

    toggleExpenseCompleted: (
      state,
      action: PayloadAction<{ monthId: string; expenseId: string }>
    ) => {
      const budget = state.budgets.find((b) => b.id === action.payload.monthId);
      if (budget) {
        const expense = budget.expenses.find(
          (e) => e.id === action.payload.expenseId
        );
        if (expense) {
          expense.isCompleted = !expense.isCompleted;
        }
      }
    },

    removeExpense: (
      state,
      action: PayloadAction<{ monthId: string; expenseId: string }>
    ) => {
      const budget = state.budgets.find((b) => b.id === action.payload.monthId);
      if (budget) {
        budget.expenses = budget.expenses.filter(
          (e) => e.id !== action.payload.expenseId
        );
      }
    },

    createMonthBudget: (
      state,
      action: PayloadAction<{ year: number; month: number; copyFromMonthId?: string }>
    ) => {
      const { year, month, copyFromMonthId } = action.payload;
      const monthId = createMonthId(year, month);

      // Check if already exists
      if (state.budgets.find((b) => b.id === monthId)) {
        return;
      }

      let expenses: PlannedExpense[] = [];
      let incomes: IncomeItem[] = [];

      if (copyFromMonthId) {
        const sourceBudget = state.budgets.find((b) => b.id === copyFromMonthId);
        if (sourceBudget) {
          // Copy expenses but reset isCompleted to false
          expenses = sourceBudget.expenses.map((e) => ({
            ...e,
            id: generateId(),
            isCompleted: false,
          }));
          // Copy incomes
          incomes = sourceBudget.incomes.map((i) => ({
            ...i,
            id: generateId(),
          }));
        }
      }

      state.budgets.push({
        id: monthId,
        year,
        month,
        incomes,
        expenses,
      });
    },
  },
});

export const {
  setCurrentMonth,
  addIncome,
  updateIncome,
  removeIncome,
  addExpense,
  updateExpense,
  toggleExpenseCompleted,
  removeExpense,
  createMonthBudget,
} = budgetSlice.actions;

export default budgetSlice.reducer;
