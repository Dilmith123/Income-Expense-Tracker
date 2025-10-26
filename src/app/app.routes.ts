import { Routes } from '@angular/router';
import { Expense } from './components/expense/expense';
import { UpdateExpense } from './components/update-expense/update-expense';
import { Income } from './components/income/income';
import { UpdateIncome } from './components/update-income/update-income';

import { StatsDashboard } from './components/stats-dashboard/stats-dashboard';

export const routes: Routes = [
    {path:"expense", component: Expense},
    {path:"income", component: Income},
    {path:"expense/:id/edit", component: UpdateExpense},
    {path: "income/:id/edit", component: UpdateIncome},


    { path: 'dashboard', component: StatsDashboard },
    { path: '', redirectTo: '/dashboard', pathMatch: 'full' }
];
