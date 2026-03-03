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
import { useTaskContext } from '@/contexts/TaskContext';
import { useThemeContext } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Task } from '@/types/task';

const PRIORITY_OPTIONS: { value: 'high' | 'mid' | 'low'; label: string; color: string }[] = [
  { value: 'high', label: '高', color: '#ef4444' },
  { value: 'mid', label: '中', color: '#f59e0b' },
  { value: 'low', label: '低', color: '#22c55e' },
];

export function PrioritySortingScreen() {
  const { getPendingTasks, updateTask, setCurrentStep, setCurrentTask } = useTaskContext();
  const { colors } = useThemeContext();
  const pendingTasks = getPendingTasks();

  const handleSetPriority = (task: Task, priority: 'high' | 'mid' | 'low') => {
    updateTask(task.id, { priority });
  };

  const handleStartFocus = () => {
    // 優先度の高い順にソートして最初のタスクをセット
    const sorted = [...pendingTasks].sort((a, b) => {
      const order = { high: 0, mid: 1, low: 2 };
      return (order[a.priority ?? 'low'] ?? 2) - (order[b.priority ?? 'low'] ?? 2);
    });
    if (sorted.length > 0) {
      setCurrentTask(sorted[0]);
      setCurrentStep('focusTimer');
    }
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
        <TouchableOpacity onPress={() => setCurrentStep('home')} style={{ marginRight: 12 }}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.foreground }}>
          優先度を設定
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
        <Text style={{ fontSize: 14, color: colors.mutedForeground, textAlign: 'center', marginBottom: 8 }}>
          今日取り組むタスクの優先度を設定してください
        </Text>

        {pendingTasks.map((task, index) => (
          <MotiView
            key={task.id}
            from={{ opacity: 0, translateX: -20 }}
            animate={{ opacity: 1, translateX: 0 }}
            transition={{ delay: index * 60 }}
            style={{
              backgroundColor: colors.card,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: colors.border,
              padding: 16,
              gap: 10,
            }}
          >
            <Text style={{ fontSize: 15, fontWeight: '500', color: colors.foreground }}>
              {task.text}
            </Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {PRIORITY_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt.value}
                  onPress={() => handleSetPriority(task, opt.value)}
                  style={{
                    flex: 1,
                    paddingVertical: 8,
                    borderRadius: 10,
                    backgroundColor: task.priority === opt.value
                      ? opt.color + '33'
                      : colors.secondary,
                    borderWidth: 1.5,
                    borderColor: task.priority === opt.value
                      ? opt.color
                      : colors.border,
                    alignItems: 'center',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: '700',
                      color: task.priority === opt.value ? opt.color : colors.mutedForeground,
                    }}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </MotiView>
        ))}
      </ScrollView>

      <View style={{ padding: 20, borderTopWidth: 1, borderTopColor: colors.border }}>
        <Button variant="primary" size="lg" onPress={handleStartFocus}>
          フォーカスを開始
        </Button>
      </View>
    </SafeAreaView>
  );
}
