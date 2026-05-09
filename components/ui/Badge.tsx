import React from 'react';
import { View, Text } from 'react-native';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'default';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
}

export function Badge({ children, variant = 'default', size = 'md' }: BadgeProps) {
  const variantClasses = {
    success: 'bg-success-light/20 dark:bg-success-dark/20',
    warning: 'bg-warning-light/20 dark:bg-warning-dark/20',
    danger: 'bg-danger-light/20 dark:bg-danger-dark/20',
    info: 'bg-primary-100 dark:bg-primary-900',
    default: 'bg-slate-100 dark:bg-slate-700',
  };

  const textClasses = {
    success: 'text-success-dark dark:text-success-light',
    warning: 'text-warning-dark dark:text-warning-light',
    danger: 'text-danger-dark dark:text-danger-light',
    info: 'text-primary-700 dark:text-primary-300',
    default: 'text-slate-700 dark:text-slate-300',
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5',
    md: 'px-2.5 py-1',
    lg: 'px-3 py-1.5',
  };

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <View className={`${variantClasses[variant]} ${sizeClasses[size]} rounded-full self-start`}>
      <Text className={`${textClasses[variant]} ${textSizeClasses[size]} font-medium`}>
        {children}
      </Text>
    </View>
  );
}
