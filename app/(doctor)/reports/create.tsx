import { FormField } from '@/components/forms/FormField';
import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAppointments } from '@/hooks/useAppointments';
import { useReportForm } from '@/hooks/useReportForm';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function DoctorCreateReport() {
  const router = useRouter();
  const { appointments } = useAppointments();
  const { patientId } = useLocalSearchParams();

  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(patientId as string || null);

  const APPOINTMENT_OPTIONS = appointments.map((apt) => ({
    label: `${apt.visitDate} at ${apt.visitTime}`,
    value: apt.id,
  }));

  const {
    control,
    errors,
    isSubmitting,
    onSubmit,
    isEdit,
    setValue,
  } = useReportForm({
    patientId: selectedPatientId || undefined,
    onSuccess: () => {
      router.back();
    },
  });

  return (
    <Screen scroll>
      <View className="p-4">
        <View className="flex-row items-center mb-6">
          <Pressable onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#0284C7" />
          </Pressable>
          <Text className="text-2xl font-bold text-slate-900 dark:text-white ml-4">
            {isEdit ? 'Edit Report' : 'New Medical Report'}
          </Text>
        </View>

        <Animated.View entering={FadeInDown.delay(100)}>
          <Card className="p-4 mb-4 gap-4">
            <FormField
              control={control}
              name="visitId"
              label="Appointment"
              type="select"
              options={APPOINTMENT_OPTIONS}
              placeholder="Select appointment"
              error={errors.visitId?.message}
            />

            <FormField
              control={control}
              name="diagnosis"
              label="Diagnosis"
              type="textarea"
              placeholder="Enter diagnosis details..."
              error={errors.diagnosis?.message}
            />

            <FormField
              control={control}
              name="outcome"
              label="Outcome / Treatment Plan"
              type="textarea"
              placeholder="Describe treatment plan and expected outcomes..."
              error={errors.outcome?.message}
            />
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200)}>
          <Button
            onPress={onSubmit}
            loading={isSubmitting}
            fullWidth
          >
            Create Report
          </Button>
        </Animated.View>

        <View className="h-6" />
      </View>
    </Screen>
  );
}
