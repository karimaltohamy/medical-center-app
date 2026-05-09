import React, { useState } from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { formatDate, formatTime } from '@/utils/helpers/date.helpers';

interface DateTimePickerProps {
  label?: string;
  value: Date;
  onChange: (date: Date) => void;
  mode?: 'date' | 'time';
  error?: string;
  minimumDate?: Date;
  maximumDate?: Date;
}

export function DateTimePickerComponent({
  label,
  value,
  onChange,
  mode = 'date',
  error,
  minimumDate,
  maximumDate,
}: DateTimePickerProps) {
  const [show, setShow] = useState(false);

  const handleChange = (_event: any, selectedDate?: Date) => {
    setShow(Platform.OS === 'ios');
    if (selectedDate) {
      onChange(selectedDate);
    }
  };

  const displayValue = mode === 'date' ? formatDate(value) : formatTime(value);

  return (
    <View>
      {label && (
        <Text className="text-slate-700 dark:text-slate-300 text-sm font-medium mb-1">
          {label}
        </Text>
      )}
      <Pressable
        onPress={() => setShow(true)}
        className={`
          bg-white dark:bg-slate-800
          border border-slate-300 dark:border-slate-600
          rounded-lg
          px-4 py-3
          flex-row items-center justify-between
          ${error ? 'border-danger' : ''}
        `}
      >
        <Text className="text-slate-900 dark:text-white">
          {displayValue}
        </Text>
        <Ionicons
          name={mode === 'date' ? 'calendar-outline' : 'time-outline'}
          size={20}
          color="#64748B"
        />
      </Pressable>
      {error && <Text className="text-danger text-xs mt-1">{error}</Text>}

      {show && (
        <DateTimePicker
          value={value}
          mode={mode}
          display="default"
          onChange={handleChange}
          minimumDate={minimumDate}
          maximumDate={maximumDate}
        />
      )}
    </View>
  );
}
