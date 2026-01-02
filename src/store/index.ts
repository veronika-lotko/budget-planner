export { store } from './store';
export type { RootState, AppDispatch } from './store';
export { useAppDispatch, useAppSelector } from './hooks';

export {
  setCurrentMonth,
  addIncome,
  updateIncome,
  removeIncome,
  addExpense,
  updateExpense,
  toggleExpenseCompleted,
  removeExpense,
  createMonthBudget,
} from './slices/budgetSlice';

export {
  setFoodCurrentMonth,
  addFamilyMember,
  updateFamilyMember,
  removeFamilyMember,
  updateWeeklySpent,
  initializeMonthData,
  updateMemberWeeklyBudget,
} from './slices/foodTrackerSlice';
