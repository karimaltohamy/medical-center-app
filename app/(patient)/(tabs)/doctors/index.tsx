import React, { useState } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Card } from '@/components/ui/Card';
import { SearchBar } from '@/components/shared/SearchBar';
import { useDoctors } from '@/hooks/useDoctors';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function PatientDoctorsList() {
  const router = useRouter();
  const { doctors } = useDoctors();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDoctors = doctors.filter((doctor) => {
    if (searchQuery === '') return true;
    const fullName = formatFullName(doctor.firstName, doctor.lastName).toLowerCase();
    return fullName.includes(searchQuery.toLowerCase()) || doctor.field.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const renderDoctorCard = ({ item: doctor, index }: { item: any; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 50)}>
      <Card
        pressable
        onPress={() => router.push(`/(patient)/doctors/${doctor.id}`)}
        className="mb-3"
      >
        <View className="flex-row items-center">
          <View className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900 items-center justify-center mr-3">
            <Text className="text-primary-500 font-bold text-lg">
              {doctor.firstName[0]}{doctor.lastName[0]}
            </Text>
          </View>
          <View className="flex-1">
            <Text className="text-lg font-semibold text-slate-900 dark:text-white">
              Dr. {formatFullName(doctor.firstName, doctor.lastName)}
            </Text>
            <Text className="text-primary-500">{doctor.field}</Text>
            <View className="flex-row items-center mt-1">
              <Ionicons name="time-outline" size={14} color="#64748B" />
              <Text className="text-slate-600 dark:text-slate-400 text-sm ml-1">
                {doctor.shiftTime}
              </Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
        </View>
      </Card>
    </Animated.View>
  );

  return (
    <Screen scroll={false}>
      <View className="p-4">
        <Text className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
          Find Doctors
        </Text>

        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search by name or specialty..."
          className="mb-3"
        />

        {filteredDoctors.length === 0 ? (
          <Card className="p-6">
            <View className="items-center">
              <Ionicons name="search-outline" size={48} color="#94A3B8" />
              <Text className="text-slate-600 dark:text-slate-400 text-center mt-3">
                No doctors found
              </Text>
            </View>
          </Card>
        ) : (
          <FlatList
            data={filteredDoctors}
            keyExtractor={(item) => item.id}
            renderItem={renderDoctorCard}
            contentContainerClassName="pb-4"
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </Screen>
  );
}
