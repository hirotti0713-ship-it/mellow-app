import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ScrollView,
} from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { useTaskContext } from '@/contexts/TaskContext';
import { useThemeContext } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { formatTime } from '@/lib/utils';

export function FocusTimerScreen() {
  const {
    currentTask,
    focusTime,
    incrementFocusTime,
    completeCurrentTask,
    setCurrentStep,
    getPendingTasks,
    setCurrentTask,
    recordFocusCompletion,
  } = useTaskContext();
  const { colors } = useThemeContext();
  const [isRunning, setIsRunning] = useState(false);
  const [localTime, setLocalTime] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setLocalTime((prev) => prev + 1);
        incrementFocusTime();
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, incrementFocusTime]);

  const handleComplete = () => {
    setIsRunning(false);
    completeCurrentTask();
    recordFocusCompletion();

    const remaining = getPendingTasks();
    if (remaining.length > 0) {
      Alert.alert(
        'タスク完了！',
        `残り ${remaining.length} タスクあります。次のタスクに進みますか？`,
        [
          {
            text: '休憩する',
            onPress: () => setCurrentStep('breakTimer'),
          },
          {
            text: '次のタスクへ',
            onPress: () => {
              setCurrentTask(remaining[0]);
              setLocalTime(0);
            },
          },
        ]
      );
    } else {
      setCurrentStep('summary');
    }
  };

  const handleBreak = () => {
    setIsRunning(false);
    setCurrentStep('breakTimer');
  };

  const circumference = 2 * Math.PI * 80;
  const progress = Math.min(localTime / (25 * 60), 1); // 25分を1周とする

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        }}
      >
        <TouchableOpacity onPress={() => setCurrentStep('prioritySorting')} style={{ marginRight: 12 }}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.foreground }}>
          フォーカスタイマー
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        {/* Current task */}
        {currentTask && (
          <MotiView
            from={{ opacity: 0, translateY: -10 }}
            animate={{ opacity: 1, translateY: 0 }}
            style={{
              backgroundColor: colors.card,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: currentTask.color ? currentTask.color + '44' : colors.border,
              padding: 16,
              width: '100%',
              marginBottom: 40,
            }}
          >
            <Text style={{ fontSize: 12, color: colors.mutedForeground, marginBottom: 4 }}>
              現在のタスク
            </Text>
            <Text style={{ fontSize: 16, fontWeight: '600', color: colors.foreground }}>
              {currentTask.text}
            </Text>
          </MotiView>
        )}

        {/* Timer circle */}
        <MotiView
          from={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', delay: 200 }}
          style={{
            width: 200,
            height: 200,
            borderRadius: 100,
            backgroundColor: colors.primary + '22',
            borderWidth: 4,
            borderColor: isRunning ? colors.primary : colors.border,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 40,
          }}
        >
          <Text style={{ fontSize: 48, fontWeight: 'bold', color: colors.foreground }}>
            {formatTime(localTime)}
          </Text>
          <Text style={{ fontSize: 13, color: colors.mutedForeground, marginTop: 4 }}>
            {isRunning ? '集中中...' : '準備完了'}
          </Text>
        </MotiView>

        {/* Controls */}
        <View style={{ flexDirection: 'row', gap: 16, marginBottom: 24 }}>
          <TouchableOpacity
            onPress={() => setIsRunning(!isRunning)}
            style={{
              width: 64,
              height: 64,
              borderRadius: 32,
              backgroundColor: colors.primary,
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: colors.primary,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.4,
              shadowRadius: 8,
              elevation: 8,
            }}
          >
            <Ionicons
              name={isRunning ? 'pause' : 'play'}
              size={28}
              color="#ffffff"
            />
          </TouchableOpacity>
        </View>

        {/* Action buttons */}
        <View style={{ width: '100%', gap: 12 }}>
          <Button variant="primary" size="lg" onPress={handleComplete}>
            <Ionicons name="checkmark" size={18} color="#ffffff" />
            <Text style={{ fontSize: 15, fontWeight: '600', color: '#ffffff' }}>
              タスク完了
            </Text>
          </Button>
          <Button variant="secondary" size="lg" onPress={handleBreak}>
            <Ionicons name="cafe-outline" size={18} color={colors.foreground} />
            <Text style={{ fontSize: 15, fontWeight: '600', color: colors.foreground }}>
              休憩する
            </Text>
          </Button>
        </View>

        {/* Total focus time */}
        <Text style={{ fontSize: 13, color: colors.mutedForeground, marginTop: 24 }}>
          本日の合計集中時間: {formatTime(focusTime)}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
