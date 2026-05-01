import { z } from 'zod';

export const bookingSchema = z.object({
  serviceId: z.string().min(1),
  startAt: z.string().datetime(),
  customerName: z.string().min(2, 'Nombre demasiado corto').max(80),
  customerEmail: z.string().email('Email no válido'),
  customerPhone: z
    .string()
    .min(9, 'Teléfono no válido')
    .max(20)
    .regex(/^[0-9 +()-]+$/, 'Solo dígitos y + - ( )'),
  dogName: z.string().max(40).optional().or(z.literal('')),
  dogBreed: z.string().max(60).optional().or(z.literal('')),
  notes: z.string().max(500).optional().or(z.literal(''))
});
export type BookingInput = z.infer<typeof bookingSchema>;

export const statusSchema = z.enum(['pending', 'confirmed', 'completed', 'cancelled']);
