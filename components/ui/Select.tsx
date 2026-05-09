import React, { useState } from 'react';
import { View, Text, Pressable, Modal, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps {
  label?: string;
  placeholder?: string;
  value?: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

export function Select({
  label,
  placeholder = 'Select an option',
  value,
  options,
  onChange,
  error,
  disabled = false,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find((opt) => opt.value === value);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <View>
      {label && (
        <Text className="text-slate-700 dark:text-slate-300 text-sm font-medium mb-1">
          {label}
        </Text>
      )}
      <Pressable
        onPress={() => !disabled && setIsOpen(true)}
        className={`
          bg-white dark:bg-slate-800
          border border-slate-300 dark:border-slate-600
          rounded-lg
          px-4 py-3
          flex-row items-center justify-between
          ${error ? 'border-danger' : ''}
          ${disabled ? 'opacity-50' : ''}
        `}
      >
        <Text
          className={
            selectedOption
              ? 'text-slate-900 dark:text-white'
              : 'text-slate-400 dark:text-slate-500'
          }
        >
          {selectedOption?.label || placeholder}
        </Text>
        <Ionicons
          name="chevron-down"
          size={20}
          className="text-slate-400 dark:text-slate-500"
        />
      </Pressable>
      {error && <Text className="text-danger text-xs mt-1">{error}</Text>}

      <Modal visible={isOpen} transparent animationType="fade">
        <Pressable
          className="flex-1 bg-black/50 justify-end"
          onPress={() => setIsOpen(false)}
        >
          <Pressable className="bg-white dark:bg-slate-800 rounded-t-3xl max-h-96">
            <View className="p-4 border-b border-slate-200 dark:border-slate-700">
              <Text className="text-lg font-semibold text-slate-900 dark:text-white">
                {label || 'Select an option'}
              </Text>
            </View>
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => handleSelect(item.value)}
                  className={`
                    px-4 py-4 border-b border-slate-100 dark:border-slate-700
                    ${item.value === value ? 'bg-primary-50 dark:bg-primary-900/20' : ''}
                  `}
                >
                  <Text
                    className={
                      item.value === value
                        ? 'text-primary-600 dark:text-primary-400 font-medium'
                        : 'text-slate-900 dark:text-white'
                    }
                  >
                    {item.label}
                  </Text>
                </Pressable>
              )}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
