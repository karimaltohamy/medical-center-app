import { z } from 'zod';

export const createDoctorSchema = z.object({
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters'),
  lastName: z
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters'),
  field: z
    .string()
    .min(1, 'Specialty is required')
    .max(100, 'Specialty must be less than 100 characters'),
  experienceYears: z
    .number({
      required_error: 'Experience is required',
      invalid_type_error: 'Experience must be a number',
    })
    .int('Experience must be a whole number')
    .min(0, 'Experience cannot be negative')
    .max(50, 'Experience cannot exceed 50 years'),
  shiftTime: z
    .string()
    .min(1, 'Shift time is required')
    .regex(
      /^\d{1,2}:\d{2} (AM|PM) - \d{1,2}:\d{2} (AM|PM)$/,
      'Shift time must be in format "9:00 AM - 5:00 PM"'
    ),
  unitId: z
    .string()
    .min(1, 'Unit is required'),
  email: z
    .string()
    .email('Invalid email address')
    .optional()
    .or(z.literal('')),
  phone: z
    .string()
    .optional()
    .or(z.literal('')),
  photoUrl: z
    .string()
    .url('Invalid URL')
    .optional()
    .or(z.literal('')),
});

export const updateDoctorSchema = createDoctorSchema.partial();

export type CreateDoctorFormData = z.infer<typeof createDoctorSchema>;
export type UpdateDoctorFormData = z.infer<typeof updateDoctorSchema>;
