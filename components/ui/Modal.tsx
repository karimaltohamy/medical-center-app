import React from 'react';
import { View, Text, Modal as RNModal, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export function Modal({ visible, onClose, title, children, size = 'md' }: ModalProps) {
  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
  };

  return (
    <RNModal visible={visible} transparent animationType="none">
      <Animated.View entering={FadeIn} className="flex-1 bg-black/50 justify-center items-center p-4">
        <Pressable className="absolute inset-0" onPress={onClose} />
        <Animated.View
          entering={SlideInDown.springify()}
          className={`bg-white dark:bg-slate-800 rounded-2xl ${sizeClasses[size]} w-full max-h-[80%]`}
        >
          {title && (
            <View className="flex-row items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
              <Text className="text-xl font-semibold text-slate-900 dark:text-white">
                {title}
              </Text>
              <Pressable onPress={onClose} className="p-1">
                <Ionicons name="close" size={24} color="#64748B" />
              </Pressable>
            </View>
          )}
          <ScrollView className="p-4">
            {children}
          </ScrollView>
        </Animated.View>
      </Animated.View>
    </RNModal>
  );
}
