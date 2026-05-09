import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

interface FilterBarProps {
  options: string[];
  selected: string | null;
  onSelect: (value: string | null) => void;
  placeholder?: string;
}

export function FilterBar({
  options,
  selected,
  onSelect,
  placeholder = 'All',
}: FilterBarProps) {
  return (
    <View className='mt-5'>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="gap-2"
      >
        {/* All Filter */}
        <Pressable
          onPress={() => onSelect(null)}
          className={`px-4 py-2 rounded-full ${selected === null
              ? 'bg-primary-500'
              : 'bg-slate-100 dark:bg-slate-700'
            }`}
        >
          <Text className={`text-sm font-medium ${selected === null ? 'text-white' : 'text-slate-700 dark:text-slate-300'
            }`}>
            {placeholder}
          </Text>
        </Pressable>

        {/* Option Filters */}
        {options.map((option) => (
          <Pressable
            key={option}
            onPress={() => onSelect(option)}
            className={`px-4 py-2 rounded-full ${selected === option
                ? 'bg-primary-500'
                : 'bg-slate-100 dark:bg-slate-700'
              }`}
          >
            <Text className={`text-sm font-medium ${selected === option ? 'text-white' : 'text-slate-700 dark:text-slate-300'
              }`}>
              {option}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
