import React, { forwardRef } from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  containerClassName?: string;
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      error,
      leftIcon,
      rightIcon,
      onRightIconPress,
      containerClassName,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <View className={containerClassName}>
        {label && (
          <Text className="text-slate-700 dark:text-slate-300 text-sm font-medium mb-1">
            {label}
          </Text>
        )}
        <View className="relative">
          {leftIcon && (
            <View className="absolute left-3 top-0 h-full justify-center z-10">
              <Ionicons
                name={leftIcon}
                size={20}
                className="text-slate-400 dark:text-slate-500"
              />
            </View>
          )}
          <TextInput
            ref={ref}
            className={`
              bg-white dark:bg-slate-800
              border border-slate-300 dark:border-slate-600
              rounded-lg
              px-4 py-3
              text-slate-900 dark:text-white
              ${leftIcon ? 'pl-10' : ''}
              ${rightIcon ? 'pr-10' : ''}
              ${error ? 'border-danger' : 'focus:border-primary-500'}
              ${className || ''}
            `}
            placeholderTextColor="#94A3B8"
            {...props}
          />
          {rightIcon && (
            <Pressable
              onPress={onRightIconPress}
              className="absolute right-3 top-0 h-full justify-center z-10"
            >
              <Ionicons
                name={rightIcon}
                size={20}
                className="text-slate-400 dark:text-slate-500"
              />
            </Pressable>
          )}
        </View>
        {error && (
          <Text className="text-danger text-xs mt-1">
            {error}
          </Text>
        )}
      </View>
    );
  }
);

Input.displayName = 'Input';

// Need to import Pressable
import { Pressable } from 'react-native';
