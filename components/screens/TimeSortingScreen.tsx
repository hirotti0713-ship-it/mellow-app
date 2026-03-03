import React, { useState } from 'react';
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

export function TimeSortingScreen() {
  const { getUnsortedTasks, updateTask, setCurrentStep } = useTaskContext();
  const { colors } = useThemeContext();
  const unsortedTasks = getUnsortedTasks();

  const handleSort = (task: Task, duration: 'quick' | 'long') => {
    updateTask(task.id, { duration });
  };

  const handleNext = () => {
    setCurrentStep('taskBreakdown');
  };

  const allSorted = unsortedTasks.length === 0;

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
        <TouchableOpacity onPress={() => setCurrentStep('taskInput')} style={{ marginRight: 12 }}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.foreground }}>
          所要時間を分類
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
        <Text style={{ fontSize: 14, color: colors.mutedForeground, textAlign: 'center', marginBottom: 8 }}>
          各タスクが「短時間（30分以内）」か「長時間（30分超）」かを選んでください
        </Text>

        {unsortedTasks.map((task, index) => (
          <MotiView
            key={task.id}
            from={{ opacity: 0, translateX: -20 }}
            animate={{ opacity: 1, translateX: 0 }}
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
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity
                onPress={() => handleSort(task, 'quick')}
                style={{
                  flex: 1,
                  paddingVertical: 10,
                  borderRadius: 12,
                  backgroundColor: colors.success + '22',
                  borderWidth: 1,
                  borderColor: colors.success + '66',
                  alignItems: 'center',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <Ionicons name="flash" size={16} color={colors.success} />
                <Text style={{ fontSize: 13, fontWeight: '600', color: colors.success }}>
                  短時間
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleSort(task, 'long')}
                style={{
                  flex: 1,
                  paddingVertical: 10,
                  borderRadius: 12,
                  backgroundColor: colors.warning + '22',
                  borderWidth: 1,
                  borderColor: colors.warning + '66',
                  alignItems: 'center',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <Ionicons name="time" size={16} color={colors.warning} />
                <Text style={{ fontSize: 13, fontWeight: '600', color: colors.warning }}>
                  長時間
                </Text>
              </TouchableOpacity>
            </View>
          </MotiView>
        ))}

        {allSorted && (
          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ alignItems: 'center', paddingVertical: 16 }}
          >
            <Ionicons name="checkmark-circle" size={48} color={colors.success} />
            <Text style={{ fontSize: 16, color: colors.success, fontWeight: '600', marginTop: 8 }}>
              すべて分類完了！
            </Text>
          </MotiView>
        )}
      </ScrollView>

      {allSorted && (
        <View style={{ padding: 20, borderTopWidth: 1, borderTopColor: colors.border }}>
          <Button variant="primary" size="lg" onPress={handleNext}>
            次へ（タスクを細分化）
          </Button>
        </View>
      )}
    </SafeAreaView>
  );
}
