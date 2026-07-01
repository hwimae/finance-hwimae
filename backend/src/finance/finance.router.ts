import { Router } from 'express';
import type { BackendDeps } from '../dependencies';
import { createFinanceBudgetsRouter } from './budgets/budgets.router';
import { createFinanceCategoriesRouter } from './categories/categories.router';
import { createFinanceExpensesRouter } from './expenses/expenses.router';
import { createFinanceGroupsRouter } from './groups/groups.router';
import { createFinanceSpendingRouter } from './spending/spending.router';

export function createFinanceRouter(deps: BackendDeps): Router {
  const router = Router();

  router.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });
  router.use('/categories', createFinanceCategoriesRouter(deps));
  router.use('/expenses', createFinanceExpensesRouter(deps));
  router.use('/budgets', createFinanceBudgetsRouter(deps));
  router.use('/groups', createFinanceGroupsRouter(deps));
  router.use('/spending', createFinanceSpendingRouter(deps));

  return router;
}
