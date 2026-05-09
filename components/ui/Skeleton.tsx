import React, { useEffect } from 'react';
import { View, ViewProps } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';

interface SkeletonProps extends ViewProps {
  width?: number | string;
  height?: number | string;
  circle?: boolean;
}

export function Skeleton({ width, height = 16, circle = false, className, ...props }: SkeletonProps) {
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(1, { duration: 1000 }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(opacity.value, [0.3, 1], [0.3, 1]),
  }));

  const widthStyle = typeof width === 'number' ? { width } : width ? { width } : { width: '100%' };
  const heightStyle = typeof height === 'number' ? { height } : { height };

  return (
    <Animated.View
      style={[widthStyle, heightStyle, animatedStyle]}
      className={`
        bg-slate-200 dark:bg-slate-700
        ${circle ? 'rounded-full' : 'rounded-lg'}
        ${className || ''}
      `}
      {...props}
    />
  );
}
