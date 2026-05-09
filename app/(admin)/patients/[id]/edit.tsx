import { FormField } from '@/components/forms/FormField';
import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { usePatientForm } from '@/hooks/usePatientForm';
import { usePatients } from '@/hooks/usePatients';
import { BloodGroup, Sex } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

const SEX_OPTIONS = [
  { label: 'Male', value: Sex.MALE },
  { label: 'Female', value: Sex.FEMALE },
  { label: 'Other', value: Sex.OTHER },
  { label: 'Prefer not to say', value: Sex.PREFER_NOT_TO_SAY },
];

const BLOOD_GROUP_OPTIONS = [
  { label: 'A+', value: BloodGroup.A_POSITIVE },
  { label: 'A-', value: BloodGroup.A_NEGATIVE },
  { label: 'B+', value: BloodGroup.B_POSITIVE },
  { label: 'B-', value: BloodGroup.B_NEGATIVE },
  { label: 'AB+', value: BloodGroup.AB_POSITIVE },
  { label: 'AB-', value: BloodGroup.AB_NEGATIVE },
  { label: 'O+', value: BloodGroup.O_POSITIVE },
  { label: 'O-', value: BloodGroup.O_NEGATIVE },
];

export default function AdminEditPatient() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { patients, fetchPatients } = usePatients();
  const patient = patients.find((p) => p.id === id);

  const {
    control,
    errors,
    isSubmitting,
    onSubmit,
    isEdit,
  } = usePatientForm({
    patient,
    onSuccess: () => {
      fetchPatients();
      router.back();
    },
  });

  if (!patient && patients.length > 0) {
    return (
      <Screen>
        <View className="flex-1 items-center justify-center">
          <Text className="text-slate-600 dark:text-slate-400">Patient not found</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <View className="p-4">
        <Animated.View entering={FadeInDown}>
          <Pressable onPress={() => router.back()} className="flex-row items-center mb-4">
            <Ionicons name="arrow-back" size={24} color="#0284C7" />
            <Text className="text-primary-500 font-semibold ml-2">Back</Text>
          </Pressable>
          <Text className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            Edit Patient
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100)}>
          <Card className="p-4 mb-4 gap-4">
            <FormField
              control={control}
              name="firstName"
              label="First Name"
              placeholder="Enter first name"
              error={errors.firstName?.message}
            />

            <FormField
              control={control}
              name="lastName"
              label="Last Name"
              placeholder="Enter last name"
              error={errors.lastName?.message}
            />

            <FormField
              control={control}
              name="sex"
              label="Sex"
              type="select"
              options={SEX_OPTIONS}
              error={errors.sex?.message}
            />

            <FormField
              control={control}
              name="birthDate"
              label="Date of Birth"
              type="date"
              error={errors.birthDate?.message}
            />

            <FormField
              control={control}
              name="bloodGroup"
              label="Blood Group"
              type="select"
              options={BLOOD_GROUP_OPTIONS}
              error={errors.bloodGroup?.message}
            />

            <FormField
              control={control}
              name="phone"
              label="Phone Number"
              placeholder="+1 234 567 8900"
              keyboardType="phone-pad"
              error={errors.phone?.message}
            />

            <FormField
              control={control}
              name="email"
              label="Email (Optional)"
              placeholder="patient@example.com"
              keyboardType="email-address"
              error={errors.email?.message}
            />

            <FormField
              control={control}
              name="medicalNotes"
              label="Medical Notes (Optional)"
              type="textarea"
              placeholder="Any relevant medical history or notes..."
              error={errors.medicalNotes?.message}
            />
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200)}>
          <Button
            onPress={onSubmit}
            loading={isSubmitting}
            fullWidth
          >
            Update Patient
          </Button>
        </Animated.View>

        <View className="h-6" />
      </View>
    </Screen>
  );
}
