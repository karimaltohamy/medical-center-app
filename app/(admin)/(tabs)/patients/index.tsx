import { Screen } from '@/components/layout/Screen';
import { SearchBar } from '@/components/shared/SearchBar';
import { Button } from '@/components/ui';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { usePatients } from '@/hooks/usePatients';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { formatDate } from '@/utils/helpers/date.helpers';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';

export default function AdminPatientsList() {
  const router = useRouter();
  const { patients, loading, searchPatients, deletePatient } = usePatients();
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredPatients = patients.filter((patient) => {
    if (searchQuery === '') return true;
    return formatFullName(patient.firstName, patient.lastName).toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleDelete = async (id: string) => {
    try {
      await deletePatient(id);
    } catch (error) {
      console.error('Failed to delete patient:', error);
    }
  };

  const renderPatientCard = ({ item: patient, index }: { item: any; index: number }) => (
    <Card
      pressable
      onPress={() => router.push(`/(admin)/patients/${patient.id}`)}
      className="mb-3"
      delay={index * 50}
    >
      <View className="flex-row items-center">
        <View className="flex-1">
          <Text className="text-lg font-semibold text-slate-900 dark:text-white">
            {formatFullName(patient.firstName, patient.lastName)}
          </Text>
          <Text className="text-slate-600 dark:text-slate-400 text-sm">
            {patient.phone}
          </Text>
          <Text className="text-slate-500 dark:text-slate-500 text-xs mt-1">
            Blood: {patient.bloodGroup} • DOB: {formatDate(patient.birthDate)}
          </Text>
          <Text className="text-slate-500 dark:text-slate-500 text-xs truncate max-w-64">
            {patient.medicalNotes || ''}
          </Text>
        </View>
        <View className="flex-row gap-2">
          <Pressable
            onPress={() => router.push(`/(admin)/patients/${patient.id}/edit`)}
            className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg"
          >
            <Ionicons name="pencil-outline" size={20} color="#0284C7" />
          </Pressable>
          <Pressable
            onPress={() => handleDelete(patient.id)}
            className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg"
          >
            <Ionicons name="trash-outline" size={20} color="#EF4444" />
          </Pressable>
        </View>
      </View>
    </Card>
  );

  return (
    <Screen scroll={false}>
      <View className="p-4">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-2xl font-bold text-slate-900 dark:text-white">
            Patients
          </Text>
          <Button
            onPress={() => router.push('/(admin)/patients/create')}
            icon={<Ionicons name="add" size={20} color="#FFFFFF" />}
          >
            Add Patient
          </Button>
        </View>

        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search patients by name..."
          className="mb-3"
        />

        {loading ? (
          <View className="gap-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="mb-3 p-4">
                <View className="h-20 bg-slate-200 dark:bg-slate-700 rounded-lg" />
              </Card>
            ))}
          </View>
        ) : filteredPatients.length === 0 ? (
          <EmptyState
            icon="people-outline"
            title="No Patients Found"
            description={searchQuery ? 'Try adjusting your search' : 'Add your first patient to get started'}
            actionLabel={searchQuery ? undefined : 'Add Patient'}
            onAction={() => router.push('/(admin)/patients/create')}
          />
        ) : (
          <FlatList
            data={filteredPatients}
            keyExtractor={(item) => item.id}
            renderItem={renderPatientCard}
            contentContainerClassName="pb-4"
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </Screen>
  );
}