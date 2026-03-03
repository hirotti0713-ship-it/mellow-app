import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { useTaskContext } from '@/contexts/TaskContext';
import { useThemeContext } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { formatTime } from '@/lib/utils';

const BREAK_DURATION = 5 * 60; // 5分

export function BreakTimerScreen() {
  const { incrementBreakTime, resetBreakTime, setCurrentStep, getPendingTasks, setCurrentTask } = useTaskContext();
  const { colors } = useThemeContext();
  const [timeLeft, setTimeLeft] = useState(BREAK_DURATION);
  const [isRunning, setIsRunning] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
        incrementBreakTime();
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, timeLeft, incrementBreakTime]);

  const handleResume = () => {
    resetBreakTime();
    const pending = getPendingTasks();
    if (pending.length > 0) {
      setCurrentTask(pending[0]);
      setCurrentStep('focusTimer');
    } else {
      setCurrentStep('summary');
    }
  };

  const progress = 1 - timeLeft / BREAK_DURATION;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 }}>
        <MotiView
          from={{ opacity: 0, translateY: -20 }}
          animate={{ opacity: 1, translateY: 0 }}
          style={{ alignItems: 'center', marginBottom: 48 }}
        >
          <Ionicons name="cafe" size={48} color={colors.primary} style={{ marginBottom: 12 }} />
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: colors.foreground, marginBottom: 8 }}>
            休憩タイム
          </Text>
          <Text style={{ fontSize: 14, color: colors.mutedForeground, textAlign: 'center' }}>
            少し休んで、次のタスクに備えましょう
          </Text>
        </MotiView>

        {/* Timer */}
        <MotiView
          from={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', delay: 200 }}
          style={{
            width: 180,
            height: 180,
            borderRadius: 90,
            backgroundColor: colors.primary + '22',
            borderWidth: 4,
            borderColor: colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 40,
          }}
        >
          <Text style={{ fontSize: 44, fontWeight: 'bold', color: colors.foreground }}>
            {formatTime(timeLeft)}
          </Text>
          <Text style={{ fontSize: 12, color: colors.mutedForeground, marginTop: 4 }}>
            残り時間
          </Text>
        </MotiView>

        {/* Controls */}
        <View style={{ width: '100%', gap: 12 }}>
          <Button variant="primary" size="lg" onPress={handleResume}>
            <Ionicons name="play" size={18} color="#ffffff" />
            <Text style={{ fontSize: 15, fontWeight: '600', color: '#ffffff' }}>
              フォーカスに戻る
            </Text>
          </Button>
          <Button variant="ghost" onPress={() => setCurrentStep('summary')}>
            <Text style={{ fontSize: 14, color: colors.mutedForeground }}>
              セッションを終了する
            </Text>
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}
