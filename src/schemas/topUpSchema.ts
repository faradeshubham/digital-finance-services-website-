import { z } from 'zod';

export const topUpSchema = z.object({
  platformId: z.string().min(1, 'Please select a platform'),
  packageId: z.string().min(1, 'Please select a token package'),
  userId: z.string().min(3, 'User ID must be at least 3 characters long'),
  username: z.string().min(2, 'Username must be at least 2 characters long'),
  email: z.string().email('Please enter a valid email address'),
  whatsappNumber: z.string()
    .min(10, 'WhatsApp number must be at least 10 digits')
    .max(15, 'WhatsApp number cannot exceed 15 digits')
    .regex(/^[+]?[0-9\s-]+$/, 'WhatsApp number must contain only numbers, spaces, or "+"'),
  acceptTerms: z.boolean().refine((val) => val === true, 'You must accept the terms and conditions'),
});

export type TopUpFormValues = z.infer<typeof topUpSchema>;
