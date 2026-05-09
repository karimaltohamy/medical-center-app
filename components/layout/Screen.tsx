import React from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ScreenProps extends ViewProps {
  children: React.ReactNode;
  scroll?: boolean;
  keyboardAvoiding?: boolean;
  safeArea?: boolean;
}

export function Screen({
  children,
  scroll = false,
  keyboardAvoiding = true,
  safeArea = true,
  className,
  ...props
}: ScreenProps) {
  const Container = safeArea ? SafeAreaView : View;
  const Content = scroll ? ScrollView : View;

  const content = (
    <Container className={`flex-1 bg-white dark:bg-slate-900 ${className || ''}`} {...props}>
      <Content
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={scroll ? { flexGrow: 1 } : undefined}
      >
        {children}
      </Content>
    </Container>
  );

  if (keyboardAvoiding && Platform.OS === 'ios') {
    return (
      <KeyboardAvoidingView behavior="padding" className="flex-1">
        {content}
      </KeyboardAvoidingView>
    );
  }

  return content;
}
