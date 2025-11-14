import { z } from 'zod'
import { isValidPhoneNumber } from 'react-phone-number-input'

export const userSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name must be less than 50 characters'),
  email: z.string().email('Invalid email address'),
  phoneNumber: z.string()
    .min(1, 'Phone number is required')
    .refine((value) => isValidPhoneNumber(value), {
      message: 'Please enter a valid phone number with country code',
    }),
  role: z.enum(['Guest', 'Admin', 'User'], {
    required_error: 'Please select a role',
  }),
  active: z.boolean(),
  bio: z.string().min(10, 'Bio must be at least 10 characters').max(500, 'Bio must be less than 500 characters'),
  avatar: z.string().url('Invalid URL').optional().or(z.literal('')),
})

export type UserFormData = z.infer<typeof userSchema>