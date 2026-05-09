import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createReportSchema } from '@/utils/validators/report.validator';
import { useReportsStore } from '@/store';
import { useEffect } from 'react';

interface UseReportFormProps {
  appointmentId?: string;
  patientId?: string;
  onSuccess?: () => void;
}

export function useReportForm({ appointmentId, patientId, onSuccess }: UseReportFormProps) {
  const { createReport } = useReportsStore();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
  } = useForm({
    resolver: zodResolver(createReportSchema),
    defaultValues: {
      diagnosis: '',
      outcome: '',
      visitId: appointmentId || '',
    },
  });

  useEffect(() => {
    if (patientId) {
      setValue('patientId', patientId);
    }
  }, [patientId, setValue]);

  const onSubmit = async (data: any) => {
    try {
      await createReport(data);
      onSuccess?.();
    } catch (error) {
      throw error;
    }
  };

  return {
    control,
    errors,
    isSubmitting,
    onSubmit: handleSubmit(onSubmit),
    reset,
    setValue,
  };
}
