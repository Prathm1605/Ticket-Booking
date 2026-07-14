import { z } from 'zod';

export const reportQuerySchema = z.object({
  page: z.preprocess((a) => parseInt(a, 10), z.number().positive().default(1)),
  limit: z.preprocess((a) => parseInt(a, 10), z.number().positive().default(10)),
  sortBy: z.string().optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
  status: z.string().optional(),
  search: z.string().optional(),
  fromDate: z.string().optional(),
  toDate: z.string().optional()
}).refine((data) => {
  if (data.fromDate && data.toDate) {
    const from = new Date(data.fromDate);
    const to = new Date(data.toDate);
    return from <= to;
  }
  return true;
}, {
  message: "fromDate must be before or equal to toDate",
  path: ["fromDate"] // You can attach the error to fromDate
});
