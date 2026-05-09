import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  text?: string;
  fullScreen?: boolean;
}

export function LoadingSpinner({ size = 'large', text, fullScreen = false }: LoadingSpinnerProps) {
  const content = (
    <>
      <ActivityIndicator size={size} color="#0284C7" />
      {text && (
        <Text className="text-slate-600 dark:text-slate-400 mt-3 text-base">
          {text}
        </Text>
      )}
    </>
  );

  if (fullScreen) {
    return (
      <View className="flex-1 items-center justify-center bg-white dark:bg-slate-900">
        {content}
      </View>
    );
  }

  return (
    <View className="items-center justify-center py-8">
      {content}
    </View>
  );
}
