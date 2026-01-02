export interface IncomeItem {
  id: string;
  name: string;
  amount: number;
  order: number;
}

export interface PlannedExpense {
  id: string;
  name: string;
  amount: number;
  isCompleted: boolean;
  category?: string;
  order: number;
}

export interface MonthlyBudget {
  id: string;
  year: number;
  month: number;
  incomes: IncomeItem[];
  expenses: PlannedExpense[];
}

export interface BudgetSummary {
  totalIncome: number;
  totalExpenses: number;
  cashBalance: number;
}

export interface FamilyMember {
  id: string;
  name: string;
  weeklyBudget: number;
  color: string;
}

export interface WeeklyFood {
  week: number;
  spent: number;
  remaining: number;
}

export interface MonthlyFoodData {
  memberId: string;
  monthId: string;
  weeklyData: WeeklyFood[];
  totalBudget: number;
  totalSpent: number;
  totalRemaining: number;
}

export interface MonthYear {
  year: number;
  month: number;
}

export type Currency = 'EUR' | 'USD' | 'RUB';

export interface AppSettings {
  currency: Currency;
  currencySymbol: string;
}
