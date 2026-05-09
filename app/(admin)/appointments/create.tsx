import { FormField } from '@/components/forms/FormField';
import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAppointmentForm } from '@/hooks/useAppointmentForm';
import { useDoctors } from '@/hooks/useDoctors';
import { usePatients } from '@/hooks/usePatients';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

const DOCTOR_OPTIONS: { label: string; value: string }[] = [];
const PATIENT_OPTIONS: { label: string; value: string }[] = [];

export default function AdminCreateAppointment() {
  const router = useRouter();
  const { id: editId } = useLocalSearchParams();
  const { doctors } = useDoctors();
  const { patients } = usePatients();

  // Populate options
  React.useEffect(() => {
    DOCTOR_OPTIONS.length = 0;
    PATIENT_OPTIONS.length = 0;
    doctors.forEach((d) => {
      DOCTOR_OPTIONS.push({
        label: `Dr. ${formatFullName(d.firstName, d.lastName)} - ${d.field}`,
        value: d.id,
      });
    });
    patients.forEach((p) => {
      PATIENT_OPTIONS.push({
        label: `${formatFullName(p.firstName, p.lastName)} (${p.bloodGroup})`,
        value: p.id,
      });
    });
  }, [doctors, patients]);

  const {
    control,
    errors,
    isSubmitting,
    onSubmit,
    isEdit,
    availableTimeSlots,
    setValue,
    watch,
  } = useAppointmentForm({
    onSuccess: () => {
      router.back();
    },
  });

  const selectedDoctorId = watch('doctorId');
  const selectedDate = watch('visitDate');

  const selectedDoctor = doctors.find((d) => d.id === selectedDoctorId);

  const handleTimeSelect = (time: string) => {
    setValue('visitTime', time, { shouldValidate: true });
  };

  return (
    <Screen scroll>
      <View className="p-4">
        <View className="flex-row items-center mb-6">
          <Pressable onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#0284C7" />
          </Pressable>
          <Text className="text-2xl font-bold text-slate-900 dark:text-white ml-4">
            {isEdit ? 'Edit Appointment' : 'New Appointment'}
          </Text>
        </View>

        <Animated.View entering={FadeInDown.delay(100)}>
          <Card className="p-4 mb-4 gap-4">
            <FormField
              control={control}
              name="doctorId"
              label="Select Doctor"
              type="select"
              options={DOCTOR_OPTIONS}
              placeholder="Choose a doctor"
              error={errors.doctorId?.message}
            />

            <FormField
              control={control}
              name="patientId"
              label="Select Patient"
              type="select"
              options={PATIENT_OPTIONS}
              placeholder="Choose a patient"
              error={errors.patientId?.message}
            />

            <FormField
              control={control}
              name="visitDate"
              label="Appointment Date"
              type="date"
              error={errors.visitDate?.message}
            />

            {selectedDoctor && selectedDate && (
              <View className="mb-4">
                <Text className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Available Time Slots
                </Text>
                {availableTimeSlots.length > 0 ? (
                  <View className="flex-row flex-wrap gap-2">
                    {availableTimeSlots.map((slot) => (
                      <Pressable
                        key={slot}
                        onPress={() => handleTimeSelect(slot)}
                        className={`px-4 py-2 rounded-lg border ${watch('visitTime') === slot
                            ? 'bg-primary-500 border-primary-500'
                            : 'bg-slate-100 dark:bg-slate-700 border-slate-300 dark:border-slate-600'
                          }`}
                      >
                        <Text className={`text-sm ${watch('visitTime') === slot ? 'text-white' : 'text-slate-700 dark:text-slate-300'
                          }`}>
                          {slot}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                ) : (
                  <Text className="text-sm text-slate-500 dark:text-slate-400">
                    Select doctor and date to see available slots
                  </Text>
                )}
                {errors.visitTime && (
                  <Text className="text-danger text-sm mt-1">{errors.visitTime.message}</Text>
                )}
                <FormField
                  control={control}
                  name="visitTime"
                  label="Selected Time"
                  placeholder="Select a time slot above"
                  error={errors.visitTime?.message}
                />
              </View>
            )}

            <FormField
              control={control}
              name="description"
              label="Reason for Visit"
              type="textarea"
              placeholder="Please describe the reason for this appointment..."
              error={errors.description?.message}
            />
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200)}>
          <Button
            onPress={onSubmit}
            loading={isSubmitting}
            fullWidth
          >
            {isEdit ? 'Update Appointment' : 'Schedule Appointment'}
          </Button>
        </Animated.View>

        <View className="h-6" />
      </View>
    </Screen>
  );
}
