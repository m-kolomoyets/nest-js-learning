import z from 'zod';
import { PAGINATION_DEFAULTS } from '../constants.js';

export const paginationQuerySchema = z.object({
  page: z.coerce.number().optional().default(PAGINATION_DEFAULTS.page),
  page_size: z.coerce.number().optional().default(PAGINATION_DEFAULTS.page_size),
});

export type PaginationQuerySchema = z.infer<typeof paginationQuerySchema>;
