import React from 'react';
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

export function RescheduleScreen() {
  const { tasks, updateTask, setCurrentStep } = useTaskContext();
  const { colors } = useThemeContext();

  const pendingTasks = tasks.filter((t) => !t.completed && t.scheduledDate);

  const handleReschedule = (task: Task, newDate: string) => {
    updateTask(task.id, { scheduledDate: newDate });
  };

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
        <TouchableOpacity onPress={() => setCurrentStep('taskList')} style={{ marginRight: 12 }}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.foreground }}>
          スケジュールを調整
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, gap: 14 }}>
        <Text style={{ fontSize: 14, color: colors.mutedForeground, textAlign: 'center', marginBottom: 8 }}>
          タスクの予定日を変更できます
        </Text>

        {pendingTasks.length === 0 ? (
          <View style={{ alignItems: 'center', paddingVertical: 48 }}>
            <Ionicons name="calendar-outline" size={48} color={colors.mutedForeground} />
            <Text style={{ fontSize: 15, color: colors.mutedForeground, marginTop: 12 }}>
              調整できるタスクはありません
            </Text>
          </View>
        ) : (
          pendingTasks.map((task, index) => (
            <MotiView
              key={task.id}
              from={{ opacity: 0, translateY: 10 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ delay: index * 60 }}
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
              <Text style={{ fontSize: 12, color: colors.mutedForeground }}>
                現在: {task.scheduledDate === 'anytime' ? 'いつでも' : task.scheduledDate}
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {DATE_OPTIONS.map((opt) => (
                  <TouchableOpacity
                    key={opt.value}
                    onPress={() => handleReschedule(task, opt.value)}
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
          ))
        )}
      </ScrollView>

      <View style={{ padding: 20, borderTopWidth: 1, borderTopColor: colors.border }}>
        <Button variant="primary" size="lg" onPress={() => setCurrentStep('home')}>
          完了
        </Button>
      </View>
    </SafeAreaView>
  );
}
