import { Screen } from '@/components/layout/Screen';
import { FilterBar } from '@/components/shared/FilterBar';
import { SearchBar } from '@/components/shared/SearchBar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { useDoctors } from '@/hooks/useDoctors';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AdminDoctorsList() {
  const router = useRouter();
  const { doctors, isLoading, deleteDoctor } = useDoctors();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedSpecialty, setSelectedSpecialty] = React.useState<string | null>(null);

  // Get unique specialties for filter
  const specialties = Array.from(new Set(doctors.map((d) => d.field)));

  // Filter doctors
  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      searchQuery === '' ||
      formatFullName(doctor.firstName, doctor.lastName).toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.field.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = !selectedSpecialty || doctor.field === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const handleDelete = async (id: string) => {
    try {
      await deleteDoctor(id);
    } catch (error) {
      console.error('Failed to delete doctor:', error);
    }
  };

  const renderDoctorCard = ({ item: doctor, index }: { item: any; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 50)}>
      <Card
        pressable
        onPress={() => router.push(`/(admin)/doctors/${doctor.id}`)}
        className="mb-3"
      >
        <View className="flex-row items-center">
          <View className="flex-1">
            <Text className="text-lg font-semibold text-slate-900 dark:text-white">
              {formatFullName(doctor.firstName, doctor.lastName)}
            </Text>
            <Text className="text-primary-500 font-medium">{doctor.field}</Text>
            <View className="flex-row items-center mt-2">
              <Ionicons name="briefcase-outline" size={16} color="#64748B" />
              <Text className="text-slate-600 dark:text-slate-400 text-sm ml-1">
                {doctor.experienceYears} years experience
              </Text>
            </View>
            <View className="flex-row items-center mt-1">
              <Ionicons name="time-outline" size={16} color="#64748B" />
              <Text className="text-slate-600 dark:text-slate-400 text-sm ml-1">
                {doctor.shiftTime}
              </Text>
            </View>
          </View>
          <View className="flex-row gap-2">
            <Pressable
              onPress={() => router.push(`/(admin)/doctors/${doctor.id}/edit`)}
              className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg"
            >
              <Ionicons name="pencil-outline" size={20} color="#0284C7" />
            </Pressable>
            <Pressable
              onPress={() => handleDelete(doctor.id)}
              className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg"
            >
              <Ionicons name="trash-outline" size={20} color="#EF4444" />
            </Pressable>
          </View>
        </View>
      </Card>
    </Animated.View>
  );

  return (
    <Screen scroll={false} cla>
      {/* Header */}
      <View className="p-4 pb-2">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-2xl font-bold text-slate-900 dark:text-white">
            Doctors
          </Text>
          <Button
            onPress={() => router.push('/(admin)/doctors/create')}
            icon={<Ionicons name="add" size={20} color="#FFFFFF" />}
          >
            Add Doctor
          </Button>
        </View>

        {/* Search */}
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search doctors by name or specialty..."
          className="mb-3"
        />

        {/* Filters */}
        <FilterBar
          options={specialties}
          selected={selectedSpecialty}
          onSelect={setSelectedSpecialty}
          placeholder="All Specialties"
        />
      </View>

      {/* List */}
      {isLoading ? (
        <View className="px-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="mb-3 p-4">
              <View className="h-20 bg-slate-200 dark:bg-slate-700 rounded-lg" />
            </Card>
          ))}
        </View>
      ) : filteredDoctors.length === 0 ? (
        <EmptyState
          icon="medical-outline"
          title="No Doctors Found"
          description={searchQuery ? 'Try adjusting your search' : 'Add your first doctor to get started'}
          actionLabel={searchQuery ? undefined : 'Add Doctor'}
          onAction={() => router.push('/(admin)/doctors/create')}
        />
      ) : (
        <FlatList
          data={filteredDoctors}
          keyExtractor={(item) => item.id}
          renderItem={renderDoctorCard}
          contentContainerClassName="px-4 pb-4"
          showsVerticalScrollIndicator={false}
        />
      )}
    </Screen>
  );
}
