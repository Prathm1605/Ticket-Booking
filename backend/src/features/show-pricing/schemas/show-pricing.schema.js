import { z } from 'zod';

const priceSchema = z.number()
  .positive('Price must be greater than 0')
  .refine(
    (val) => {
      // Allow maximum two decimal places
      return /^\d+(\.\d{1,2})?$/.test(val.toString());
    },
    { message: 'Price can have a maximum of two decimal places' }
  );

export const createPricingSchema = z.object({
  showId: z.string().uuid('Invalid show ID'),
  seatCategoryId: z.string().uuid('Invalid seat category ID'),
  price: priceSchema
});

export const bulkCreatePricingSchema = z.object({
  pricings: z.array(createPricingSchema).min(1, 'At least one pricing configuration is required')
});

export const updatePricingSchema = z.object({
  price: priceSchema
});
