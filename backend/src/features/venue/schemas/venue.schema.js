import { z } from 'zod';

export const createVenueSchema = z.object({
  name: z.string().trim().min(1, 'Venue name is required'),
  address: z.string().trim().min(1, 'Address is required'),
  city: z.string().trim().min(1, 'City is required'),
  state: z.string().trim().min(1, 'State is required'),
  country: z.string().trim().min(1, 'Country is required'),
  postalCode: z.string().trim().min(3, 'Postal code must be at least 3 characters').max(12, 'Postal code cannot exceed 12 characters'),
  latitude: z.number().min(-90).max(90).optional().nullable(),
  longitude: z.number().min(-180).max(180).optional().nullable(),
}).refine(
  (data) => {
    const hasLat = data.latitude !== undefined && data.latitude !== null;
    const hasLng = data.longitude !== undefined && data.longitude !== null;
    return hasLat === hasLng;
  },
  {
    message: "Latitude and longitude must both be provided or both be null",
    path: ["latitude"],
  }
);

export const updateVenueSchema = z.object({
  name: z.string().trim().min(1, 'Venue name is required').optional(),
  address: z.string().trim().min(1, 'Address is required').optional(),
  city: z.string().trim().min(1, 'City is required').optional(),
  state: z.string().trim().min(1, 'State is required').optional(),
  country: z.string().trim().min(1, 'Country is required').optional(),
  postalCode: z.string().trim().min(3, 'Postal code must be at least 3 characters').max(12, 'Postal code cannot exceed 12 characters').optional(),
  latitude: z.number().min(-90).max(90).optional().nullable(),
  longitude: z.number().min(-180).max(180).optional().nullable(),
}).refine(
  (data) => {
    // If neither is present in payload, it's fine (partial update).
    // If one is explicitly sent, they must both be sent or explicitly nulled together.
    if (data.latitude !== undefined || data.longitude !== undefined) {
      const hasLat = data.latitude !== undefined && data.latitude !== null;
      const hasLng = data.longitude !== undefined && data.longitude !== null;
      return hasLat === hasLng;
    }
    return true;
  },
  {
    message: "Latitude and longitude must both be provided or both be null when updating coordinates",
    path: ["latitude"],
  }
);

export const updateVenueStatusSchema = z.object({
  isActive: z.boolean({ required_error: 'isActive is required' })
});
