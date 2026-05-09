import { z } from 'zod';

export const createUnitSchema = z.object({
  unitName: z
    .string()
    .min(2, 'Unit name must be at least 2 characters')
    .max(100, 'Unit name must be less than 100 characters'),
  category: z
    .string()
    .min(1, 'Category is required')
    .max(50, 'Category must be less than 50 characters'),
  floor: z
    .number({
      required_error: 'Floor is required',
      invalid_type_error: 'Floor must be a number',
    })
    .int('Floor must be a whole number')
    .min(-5, 'Floor cannot be less than -5')
    .max(100, 'Floor cannot exceed 100'),
  contactNumber: z
    .string()
    .min(1, 'Contact number is required')
    .regex(/^[\d\s\-\+\(\)]+$/, 'Invalid phone number format'),
});

export const updateUnitSchema = createUnitSchema.partial();

export const unitSchema = createUnitSchema; // Base schema for forms

export type CreateUnitFormData = z.infer<typeof createUnitSchema>;
export type UpdateUnitFormData = z.infer<typeof updateUnitSchema>;
