import React from 'react';
import { View, Pressable, ViewProps, PressableProps } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  pressable?: boolean;
  onPress?: () => void;
  elevated?: boolean;
  delay?: number;
}

export function Card({
  children,
  pressable = false,
  onPress,
  elevated = true,
  delay = 0,
  className,
  ...props
}: CardProps) {
  const cardClasses = `
    bg-white dark:bg-slate-800
    rounded-xl
    p-4
    ${elevated ? 'shadow-md' : ''}
    ${className || ''}
  `;

  if (pressable && onPress) {
    return (
      <Animated.View entering={FadeInDown.delay(delay)}>
        <Pressable
          onPress={onPress}
          className={`${cardClasses} active:opacity-80`}
          {...(props as PressableProps)}
        >
          {children}
        </Pressable>
      </Animated.View>
    );
  }

  return (
    <Animated.View entering={FadeInDown.delay(delay)} className={cardClasses} {...props}>
      {children}
    </Animated.View>
  );
}
