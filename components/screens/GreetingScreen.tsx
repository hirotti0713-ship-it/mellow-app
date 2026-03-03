import React, { useEffect, useState } from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { MotiView } from 'moti';
import { useTaskContext } from '@/contexts/TaskContext';
import { useThemeContext } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';

export function GreetingScreen() {
  const { setCurrentStep, isReturningUser, isFirstLogin, markFirstLoginCompleted } = useTaskContext();
  const { colors } = useThemeContext();
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleStart = async () => {
    if (isFirstLogin) {
      await markFirstLoginCompleted();
    }
    if (isReturningUser) {
      setCurrentStep('home');
    } else {
      setCurrentStep('taskInput');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 }}>
        {/* Decorative bubbles */}
        <MotiView
          from={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ type: 'timing', duration: 800 }}
          style={{
            position: 'absolute',
            top: 80,
            left: 20,
            width: 120,
            height: 120,
            borderRadius: 60,
            backgroundColor: colors.primary,
          }}
        />
        <MotiView
          from={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ type: 'timing', duration: 800, delay: 200 }}
          style={{
            position: 'absolute',
            bottom: 120,
            right: 20,
            width: 160,
            height: 160,
            borderRadius: 80,
            backgroundColor: colors.primary,
          }}
        />

        {showContent && (
          <>
            <MotiView
              from={{ opacity: 0, translateY: -20 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: 'spring', delay: 100 }}
              style={{ alignItems: 'center', marginBottom: 48 }}
            >
              <Text style={{ fontSize: 36, fontWeight: 'bold', color: colors.primary, marginBottom: 8 }}>
                Mellow
              </Text>
              <Text style={{ fontSize: 16, color: colors.mutedForeground, textAlign: 'center' }}>
                {isReturningUser ? 'おかえりなさい' : 'はじめまして'}
              </Text>
            </MotiView>

            <MotiView
              from={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', delay: 300 }}
            >
              <Button
                variant="primary"
                size="lg"
                onPress={handleStart}
                style={{ paddingHorizontal: 48, paddingVertical: 18 }}
              >
                {isReturningUser ? 'はじめる' : 'タスクを入力する'}
              </Button>
            </MotiView>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}
