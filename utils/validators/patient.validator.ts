import { z } from 'zod';
import { Sex } from '@/types/enums/Sex';
import { BloodGroup } from '@/types/enums/BloodGroup';

export const createPatientSchema = z.object({
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters'),
  lastName: z
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters'),
  sex: z.nativeEnum(Sex, {
    required_error: 'Sex is required',
    invalid_type_error: 'Invalid sex value',
  }),
  birthDate: z
    .date({
      required_error: 'Birth date is required',
      invalid_type_error: 'Invalid date',
    })
    .max(new Date(), 'Birth date cannot be in the future'),
  bloodGroup: z.nativeEnum(BloodGroup, {
    required_error: 'Blood group is required',
    invalid_type_error: 'Invalid blood group',
  }),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^[\d\s\-\+\(\)]+$/, 'Invalid phone number format'),
  email: z
    .string()
    .email('Invalid email address')
    .optional()
    .or(z.literal('')),
  address: z
    .string()
    .optional()
    .or(z.literal('')),
  emergencyContact: z
    .string()
    .optional()
    .or(z.literal('')),
  medicalNotes: z
    .string()
    .max(500, 'Medical notes must be less than 500 characters')
    .optional()
    .or(z.literal('')),
  photoUrl: z
    .string()
    .url('Invalid URL')
    .optional()
    .or(z.literal('')),
});

export const updatePatientSchema = createPatientSchema.partial();

export type CreatePatientFormData = z.infer<typeof createPatientSchema>;
export type UpdatePatientFormData = z.infer<typeof updatePatientSchema>;
