import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, TextInput, View } from 'react-native';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
  className?: string;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search...',
  onClear,
  className,
}: SearchBarProps) {
  const handleClear = () => {
    onChangeText('');
    onClear?.();
  };

  return (
    <View className={`relative mb-1 ${className || ''}`}>
      <View className="absolute left-3 top-0 h-full justify-center z-10">
        <Ionicons name="search" size={20} color="#64748B" />
      </View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#94A3B8"
        className="
          bg-slate-100 dark:bg-slate-800
          rounded-lg
          px-4 py-3
          pl-10
          pr-10
          text-slate-900 dark:text-white
        "
      />
      {value.length > 0 && (
        <Pressable
          onPress={handleClear}
          className="absolute right-3 top-0 h-full justify-center z-10"
        >
          <Ionicons name="close-circle" size={20} color="#64748B" />
        </Pressable>
      )}
    </View>
  );
}
