import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createPatientSchema, updatePatientSchema, CreatePatientFormData, UpdatePatientFormData } from '@/utils/validators/patient.validator';
import { usePatientsStore } from '@/store';
import { useEffect } from 'react';

type PatientFormData = CreatePatientFormData & UpdatePatientFormData;

interface UsePatientFormProps {
  patient?: any;
  onSuccess?: () => void;
}

export function usePatientForm({ patient, onSuccess }: UsePatientFormProps) {
  const isEdit = !!patient;
  const { createPatient, updatePatient } = usePatientsStore();

   const {
     control,
     handleSubmit,
     formState: { errors, isSubmitting },
     reset,
   } = useForm<PatientFormData, any, unknown>({
     resolver: zodResolver(isEdit ? updatePatientSchema : createPatientSchema),
     defaultValues: {
       firstName: '',
       lastName: '',
       sex: 'MALE',
       birthDate: '',
       bloodGroup: 'A+',
       phone: '',
       email: '',
       medicalNotes: '',
     },
   });

  useEffect(() => {
    if (patient) {
      reset({
        firstName: patient.firstName,
        lastName: patient.lastName,
        sex: patient.sex,
        birthDate: patient.birthDate,
        bloodGroup: patient.bloodGroup,
        phone: patient.phone || '',
        email: patient.email || '',
        medicalNotes: patient.medicalNotes || '',
      });
    }
  }, [patient, reset]);

  const onSubmit = async (data: any) => {
    try {
      if (isEdit && patient) {
        await updatePatient(patient.id, data);
      } else {
        await createPatient(data);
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
