import { Screen } from '@/components/layout/Screen';
import { SearchBar } from '@/components/shared/SearchBar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { useUnits } from '@/hooks/useUnits';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AdminUnitsList() {
  const router = useRouter();
  const { units, loading, searchUnits, deleteUnit } = useUnits();
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredUnits = units.filter((unit) => {
    if (searchQuery === '') return true;
    return unit.unitName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      unit.category.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleDelete = async (id: string) => {
    try {
      await deleteUnit(id);
    } catch (error) {
      console.error('Failed to delete unit:', error);
    }
  };

  const renderUnitCard = ({ item: unit, index }: { item: any; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 50)}>
      <Card
        pressable
        onPress={() => router.push(`/(admin)/units/${unit.id}`)}
        className="mb-3"
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-lg font-semibold text-slate-900 dark:text-white">
              {unit.unitName}
            </Text>
            <Text className="text-slate-600 dark:text-slate-400 text-sm">
              {unit.category}
            </Text>
            <View className="flex-row items-center mt-2">
              <Ionicons name="location-outline" size={16} color="#64748B" />
              <Text className="text-slate-600 dark:text-slate-400 text-sm ml-1">
                Floor {unit.floor}
              </Text>
              {unit.contactNumber && (
                <>
                  <Ionicons name="call-outline" size={16} color="#64748B" className="ml-3" />
                  <Text className="text-slate-600 dark:text-slate-400 text-sm ml-1">
                    {unit.contactNumber}
                  </Text>
                </>
              )}
            </View>
          </View>
          <View className="flex-row gap-2">
            <Pressable
              onPress={() => router.push(`/(admin)/units/${unit.id}/edit`)}
              className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg"
            >
              <Ionicons name="pencil-outline" size={20} color="#0284C7" />
            </Pressable>
            <Pressable
              onPress={() => handleDelete(unit.id)}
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
    <Screen scroll={false}>
      <View className="p-4">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-2xl font-bold text-slate-900 dark:text-white">
            Units & Departments
          </Text>
          <Button
            onPress={() => router.push('/(admin)/units/create')}
            icon={<Ionicons name="add" size={20} color="#FFFFFF" />}
          >
            Add Unit
          </Button>
        </View>

        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search units..."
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
        ) : filteredUnits.length === 0 ? (
          <EmptyState
            icon="business-outline"
            title="No Units Found"
            description={searchQuery ? 'Try adjusting your search' : 'Add your first unit to get started'}
            actionLabel={searchQuery ? undefined : 'Add Unit'}
            onAction={() => router.push('/(admin)/units/create')}
          />
        ) : (
          <FlatList
            data={filteredUnits}
            keyExtractor={(item) => item.id}
            renderItem={renderUnitCard}
            contentContainerClassName="pb-4"
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </Screen>
  );
}