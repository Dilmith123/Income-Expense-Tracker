import { Expense } from "./expense.model";
import { Income } from "./income.model";

export interface StatsDTO {
  income: number;
  expense: number;
  latestIncome: Income | null;
  latestExpense: Expense | null;
  balance: number;
  minIncome: number | null;
  maxIncome: number | null;
  minExpense: number | null;
  maxExpense: number | null;
}