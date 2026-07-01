import { z } from 'zod';

export const financeExpenseSourceSchema = z.enum(['manual', 'text', 'image']);

const financeExpenseSpentAtSchema = z.union([
  z.string().datetime(),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
]);

const financeExpenseFieldsSchema = z.object({
  invoiceId: z.string().min(1).optional(),
  categoryId: z.string().min(1),
  description: z.string().trim().max(1000).optional(),
  merchantName: z.string().trim().max(160).optional(),
  amount: z.number().positive(),
  spentAt: financeExpenseSpentAtSchema.optional(),
  confirmedByUser: z.boolean().optional(),
  sourceType: financeExpenseSourceSchema,
  sourceMetadata: z.unknown().optional(),
});

export const createFinanceExpenseSchema = financeExpenseFieldsSchema.extend({
  sourceType: financeExpenseSourceSchema.default('manual'),
});

export const updateFinanceExpenseSchema = financeExpenseFieldsSchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  { message: 'At least one field is required' },
);

export type CreateFinanceExpenseInput = z.infer<typeof createFinanceExpenseSchema>;
export type UpdateFinanceExpenseInput = z.infer<typeof updateFinanceExpenseSchema>;
