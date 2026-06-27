import { z } from 'zod';

export const withdrawalSchema = z.object({
  platformId: z.string().min(1, 'Please select a platform'),
  amount: z.string()
    .min(1, 'Amount is required')
    .refine((val) => {
      const num = parseFloat(val);
      return !isNaN(num) && num >= 10;
    }, 'Minimum withdrawal amount is $10 (or local equivalent)'),
  currency: z.enum(['USD', 'INR', 'USDT', 'BTC']),
  userId: z.string().min(3, 'User ID must be at least 3 characters long'),
  username: z.string().min(2, 'Username must be at least 2 characters long'),
  paymentMethod: z.enum(['UPI', 'BANK_TRANSFER', 'CRYPTO_WALLET', 'LOCAL_CASH']),
  paymentDetails: z.string()
    .min(5, 'Payout details must be at least 5 characters (e.g., UPI ID, bank account number, or crypto wallet address)'),
  contactNumber: z.string()
    .min(10, 'Contact number must be at least 10 digits')
    .max(15, 'Contact number cannot exceed 15 digits')
    .regex(/^[+]?[0-9\s-]+$/, 'Contact number must contain only numbers, spaces, or "+"'),
  additionalNotes: z.string().optional(),
  acceptTerms: z.boolean().refine((val) => val === true, 'You must accept the processing terms'),
});

export type WithdrawalFormValues = z.infer<typeof withdrawalSchema>;
