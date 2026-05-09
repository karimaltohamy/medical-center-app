import { FormField } from '@/components/forms/FormField';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { Role } from '@/types/enums/Role';
import { LoginFormData, loginSchema } from '@/utils/validators/auth.validator';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const router = useRouter();
  const { login, error, clearError, isAuthenticated, user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setIsLoading(true);
      clearError();
      await login(data.email, data.password);
      // Navigation handled by useEffect below
    } catch (err) {
      // Error is already set in store
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Redirect based on role after successful login or if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      switch (user.role) {
        case Role.ADMIN:
          router.replace('/(admin)/dashboard');
          break;
        case Role.DOCTOR:
          router.replace('/(doctor)/dashboard');
          break;
        case Role.PATIENT:
          router.replace('/(patient)/dashboard');
          break;
        default:
          router.replace('/(auth)/login');
      }
    }
  }, [isAuthenticated, user]);

  const fillCredentials = (email: string, password: string) => {
    setValue('email', email);
    setValue('password', password);
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-slate-900">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-1 px-6 justify-center">
            {/* Logo/Header */}
            <Animated.View entering={FadeInUp.delay(100)} className="items-center mb-12">
              <View className="w-20 h-20 bg-primary-500 rounded-3xl items-center justify-center mb-4">
                <Text className="text-white text-4xl font-bold">M</Text>
              </View>
              <Text className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                Medical Center
              </Text>
              <Text className="text-slate-600 dark:text-slate-400 text-center">
                Sign in to manage your healthcare
              </Text>
            </Animated.View>

            {/* Login Form */}
            <Animated.View entering={FadeInDown.delay(200)} className="gap-4">
              <FormField
                control={control}
                name="email"
                label="Email"
                placeholder="Enter your email"
                keyboardType="email-address"
                leftIcon="mail-outline"
              />

              <FormField
                control={control}
                name="password"
                label="Password"
                placeholder="Enter your password"
                secureTextEntry
                leftIcon="lock-closed-outline"
              />

              {error && (
                <View className="bg-danger-light/10 dark:bg-danger-dark/10 p-3 rounded-lg">
                  <Text className="text-danger dark:text-danger-light text-sm">
                    {error}
                  </Text>
                </View>
              )}

              <Button
                onPress={handleSubmit(onSubmit)}
                loading={isLoading}
                disabled={isLoading}
                fullWidth
                variant="primary"
              >
                Sign In
              </Button>
            </Animated.View>

            {/* Demo Credentials */}
            <Animated.View entering={FadeInDown.delay(300)} className="mt-8 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <Text className="text-slate-700 dark:text-slate-300 font-semibold mb-2">
                Demo Credentials (tap to fill):
              </Text>
              <View className="gap-y-2">
                <Pressable
                  onPress={() => fillCredentials('admin@medical.com', 'admin123')}
                  className="p-2 rounded-md bg-slate-100 dark:bg-slate-700 active:bg-slate-200 dark:active:bg-slate-600"
                >
                  <Text className="text-slate-600 dark:text-slate-400 text-sm">
                    Admin: admin@medical.com / admin123
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => fillCredentials('doctor@medical.com', 'doctor123')}
                  className="p-2 rounded-md bg-slate-100 dark:bg-slate-700 active:bg-slate-200 dark:active:bg-slate-600"
                >
                  <Text className="text-slate-600 dark:text-slate-400 text-sm">
                    Doctor: doctor@medical.com / doctor123
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => fillCredentials('patient@medical.com', 'patient123')}
                  className="p-2 rounded-md bg-slate-100 dark:bg-slate-700 active:bg-slate-200 dark:active:bg-slate-600"
                >
                  <Text className="text-slate-600 dark:text-slate-400 text-sm">
                    Patient: patient@medical.com / patient123
                  </Text>
                </Pressable>
              </View>
            </Animated.View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
