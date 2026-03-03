import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { format, addDays } from 'date-fns';
import { ja } from 'date-fns/locale';
import { useTaskContext } from '@/contexts/TaskContext';
import { useThemeContext } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Task } from '@/types/task';

const DATE_OPTIONS = [
  { label: '今日', value: format(new Date(), 'yyyy-MM-dd') },
  { label: '明日', value: format(addDays(new Date(), 1), 'yyyy-MM-dd') },
  { label: '明後日', value: format(addDays(new Date(), 2), 'yyyy-MM-dd') },
  { label: 'いつでも', value: 'anytime' },
];

export function SchedulingScreen() {
  const { getUnscheduledTasks, updateTask, setCurrentStep } = useTaskContext();
  const { colors } = useThemeContext();
  const unscheduledTasks = getUnscheduledTasks();

  const handleSchedule = (task: Task, date: string) => {
    updateTask(task.id, { scheduledDate: date });
  };

  const allScheduled = unscheduledTasks.length === 0;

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
        <TouchableOpacity onPress={() => setCurrentStep('taskBreakdown')} style={{ marginRight: 12 }}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.foreground }}>
          スケジュールを設定
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
        <Text style={{ fontSize: 14, color: colors.mutedForeground, textAlign: 'center', marginBottom: 8 }}>
          各タスクをいつ行うか選んでください
        </Text>

        {unscheduledTasks.map((task, index) => (
          <MotiView
            key={task.id}
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: index * 80 }}
            style={{
              backgroundColor: colors.card,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: colors.border,
              padding: 16,
              gap: 12,
            }}
          >
            <Text style={{ fontSize: 15, fontWeight: '500', color: colors.foreground }}>
              {task.text}
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {DATE_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt.value}
                  onPress={() => handleSchedule(task, opt.value)}
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 8,
                    borderRadius: 20,
                    backgroundColor: task.scheduledDate === opt.value
                      ? colors.primary
                      : colors.secondary,
                    borderWidth: 1,
                    borderColor: task.scheduledDate === opt.value
                      ? colors.primary
                      : colors.border,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: '600',
                      color: task.scheduledDate === opt.value
                        ? colors.primaryForeground
                        : colors.foreground,
                    }}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </MotiView>
        ))}

        {allScheduled && (
          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ alignItems: 'center', paddingVertical: 16 }}
          >
            <Ionicons name="checkmark-circle" size={48} color={colors.success} />
            <Text style={{ fontSize: 16, color: colors.success, fontWeight: '600', marginTop: 8 }}>
              スケジュール設定完了！
            </Text>
          </MotiView>
        )}
      </ScrollView>

      {allScheduled && (
        <View style={{ padding: 20, borderTopWidth: 1, borderTopColor: colors.border }}>
          <Button variant="primary" size="lg" onPress={() => setCurrentStep('home')}>
            ホームへ
          </Button>
        </View>
      )}
    </SafeAreaView>
  );
}
