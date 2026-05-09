import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  delay?: number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

export function StatCard({ title, value, icon, color, delay = 0, trend }: StatCardProps) {
  const scale = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 15 });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      entering={FadeInUp.delay(delay)}
      style={animatedStyle}
      className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm"
    >
      <View className="flex-row justify-between items-start">
        <View className="flex-1">
          <Text className="text-slate-600 dark:text-slate-400 text-sm font-medium">
            {title}
          </Text>
          <Text className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
            {value}
          </Text>
          {trend && (
            <View className="flex-row items-center mt-2">
              <Ionicons
                name={trend.isPositive ? 'trending-up' : 'trending-down'}
                size={16}
                color={trend.isPositive ? '#10B981' : '#EF4444'}
              />
              <Text
                className={`text-sm ml-1 ${
                  trend.isPositive ? 'text-success' : 'text-danger'
                }`}
              >
                {trend.value}%
              </Text>
            </View>
          )}
        </View>
        <View
          className="w-12 h-12 rounded-full items-center justify-center"
          style={{ backgroundColor: color + '20' }}
        >
          <Ionicons name={icon} size={24} color={color} />
        </View>
      </View>
    </Animated.View>
  );
}
