import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { doctorSchema } from '@/utils/validators/doctor.validator';
import { createDoctorSchema, updateDoctorSchema, CreateDoctorFormData, UpdateDoctorFormData } from '@/utils/validators/doctor.validator';
import { useDoctorsStore } from '@/store';
import { useEffect } from 'react';
import { Doctor } from '@/types/models/Doctor';

type DoctorFormData = CreateDoctorFormData & UpdateDoctorFormData;

interface UseDoctorFormProps {
  doctor?: Doctor | null;
  onSuccess?: () => void;
}

export function useDoctorForm({ doctor, onSuccess }: UseDoctorFormProps) {
  const isEdit = !!doctor;
  const { createDoctor, updateDoctor } = useDoctorsStore();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
  } = useForm<DoctorFormData>({
    resolver: zodResolver(isEdit ? updateDoctorSchema : createDoctorSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      field: '',
      experienceYears: undefined,
      shiftTime: '',
      unitId: '',
      email: '',
      phone: '',
      photoUrl: '',
    },
  });

  // Populate form when editing
  useEffect(() => {
    if (doctor) {
      reset({
        firstName: doctor.firstName,
        lastName: doctor.lastName,
        field: doctor.field,
        experienceYears: doctor.experienceYears,
        shiftTime: doctor.shiftTime,
        unitId: doctor.unitId || '',
        email: doctor.email || '',
        phone: doctor.phone || '',
        photoUrl: doctor.photoUrl || '',
      });
    }
  }, [doctor, reset]);

  const onSubmit = async (data: DoctorFormData) => {
    try {
      if (isEdit && doctor) {
        await updateDoctor(doctor.id, data);
      } else {
        await createDoctor(data);
      }
      onSuccess?.();
    } catch (error) {
      // Error handled by store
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
    setValue,
  };
}
