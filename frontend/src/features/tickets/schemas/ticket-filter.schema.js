import { z } from 'zod';
import { TICKET_CATEGORY } from '../constants/ticket.constants';

export const ticketFilterSchema = z.object({
  category: z.nativeEnum(TICKET_CATEGORY).optional().default(TICKET_CATEGORY.UPCOMING),
  search: z.string().optional(),
  page: z.coerce.number().min(1).optional().default(1),
  limit: z.coerce.number().min(1).max(50).optional().default(10)
});
