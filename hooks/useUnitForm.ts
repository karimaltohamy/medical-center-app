import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { unitSchema } from '@/utils/validators/unit.validator';
import { useUnitsStore } from '@/store';
import { useEffect } from 'react';

interface UseUnitFormProps {
  unit?: any;
  onSuccess?: () => void;
}

export function useUnitForm({ unit, onSuccess }: UseUnitFormProps) {
  const isEdit = !!unit;
  const { createUnit, updateUnit } = useUnitsStore();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(unitSchema),
    defaultValues: {
      unitName: '',
      category: '',
      floor: undefined,
      contactNumber: '',
    },
  });

  useEffect(() => {
    if (unit) {
      reset({
        unitName: unit.unitName,
        category: unit.category,
        floor: unit.floor,
        contactNumber: unit.contactNumber || '',
      });
    }
  }, [unit, reset]);

  const onSubmit = async (data: any) => {
    try {
      if (isEdit && unit) {
        await updateUnit(unit.id, data);
      } else {
        await createUnit(data);
      }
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
    isEdit,
    reset,
  };
}
