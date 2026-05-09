import { z } from 'zod';

export const createReportSchema = z.object({
  diagnosis: z
    .string()
    .min(5, 'Diagnosis must be at least 5 characters')
    .max(500, 'Diagnosis must be less than 500 characters'),
  outcome: z
    .string()
    .min(5, 'Outcome must be at least 5 characters')
    .max(1000, 'Outcome must be less than 1000 characters'),
  visitId: z
    .string()
    .min(1, 'Visit/Appointment is required'),
});

export const updateReportSchema = createReportSchema.omit({ visitId: true }).partial();

export type CreateReportFormData = z.infer<typeof createReportSchema>;
export type UpdateReportFormData = z.infer<typeof updateReportSchema>;
