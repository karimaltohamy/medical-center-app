import React from 'react';
import { View, Text, Image } from 'react-native';

type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  name: string;
  imageUrl?: string;
  size?: AvatarSize;
}

export function Avatar({ name, imageUrl, size = 'md' }: AvatarProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-xl',
  };

  // Get initials from name
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  // Generate background color from name
  const colors = [
    'bg-primary-500',
    'bg-success',
    'bg-warning',
    'bg-danger',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
  ];
  const colorIndex = name.length % colors.length;
  const bgColor = colors[colorIndex];

  if (imageUrl) {
    return (
      <View className={`${sizeClasses[size]} rounded-full overflow-hidden`}>
        <Image source={{ uri: imageUrl }} className="w-full h-full" />
      </View>
    );
  }

  return (
    <View className={`${sizeClasses[size]} ${bgColor} rounded-full items-center justify-center`}>
      <Text className={`${textSizeClasses[size]} text-white font-semibold`}>
        {initials}
      </Text>
    </View>
  );
}
