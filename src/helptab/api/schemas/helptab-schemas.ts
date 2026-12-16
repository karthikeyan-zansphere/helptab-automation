import { z } from 'zod';

export const AuthResponseSchema = z.object({
  accessToken: z.string().min(1),
  role: z.enum(['ADMIN', 'CUSTOMER', 'TECHNICIAN']),
});

export const ServiceabilitySchema = z.object({
  pincode: z.string(),
  serviceable: z.boolean(),
  areaName: z.string().optional(),
});

export const BookingSchema = z.object({
  id: z.string().min(1),
  status: z.string().min(1),
  pincode: z.string().min(1),
  baseAmount: z.number().nonnegative(),
  additionalAmount: z.number().nonnegative().default(0),
  totalAmount: z.number().nonnegative(),
  technicianId: z.string().nullable().optional(),
});

export const AdditionalChargeSchema = z.object({
  id: z.string().min(1),
  bookingId: z.string().min(1),
  description: z.string().min(1),
  amount: z.number().positive(),
  status: z.enum(['PENDING', 'APPROVED', 'REJECTED']),
});

export type BookingDto = z.infer<typeof BookingSchema>;
export type AdditionalChargeDto = z.infer<typeof AdditionalChargeSchema>;
