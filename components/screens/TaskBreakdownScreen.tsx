import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { useTaskContext } from '@/contexts/TaskContext';
import { useThemeContext } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Task, TASK_COLORS } from '@/types/task';
import { useSuggestSubtasks } from '@/hooks/useSuggestSubtasks';
import { generateUUID } from '@/lib/utils';

export function TaskBreakdownScreen() {
  const { tasks, addTaskWithDetails, removeTask, getTasksByDuration, getSubtasksForTask, setCurrentStep } = useTaskContext();
  const { colors } = useThemeContext();
  const longTasks = getTasksByDuration('long');
  const [expandedTask, setExpandedTask] = useState<string | null>(longTasks[0]?.id ?? null);
  const [newSubtaskText, setNewSubtaskText] = useState('');
  const { mutate: suggestSubtasks, isPending: isSuggesting } = useSuggestSubtasks();

  const handleAddSubtask = (parentTask: Task) => {
    if (!newSubtaskText.trim()) return;
    addTaskWithDetails(newSubtaskText.trim(), {
      parentTaskId: parentTask.id,
      color: parentTask.color,
      duration: 'quick',
    });
    setNewSubtaskText('');
  };

  const handleSuggest = (parentTask: Task) => {
    suggestSubtasks(parentTask.text, {
      onSuccess: (suggestions) => {
        suggestions.forEach((s) => {
          addTaskWithDetails(s, {
            parentTaskId: parentTask.id,
            color: parentTask.color,
            duration: 'quick',
          });
        });
      },
      onError: () => {
        Alert.alert('エラー', 'AIによる提案に失敗しました');
      },
    });
  };

  const handleSetColor = (task: Task, colorValue: string) => {
    // Update parent task color (not implemented in updateTask here, use context)
    // This is a simplified version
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
        <TouchableOpacity onPress={() => setCurrentStep('timeSorting')} style={{ marginRight: 12 }}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.foreground }}>
          タスクを細分化
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
        {longTasks.length === 0 ? (
          <View style={{ alignItems: 'center', paddingVertical: 32 }}>
            <Text style={{ fontSize: 15, color: colors.mutedForeground }}>
              長時間タスクはありません
            </Text>
          </View>
        ) : (
          longTasks.map((task, index) => {
            const subtasks = getSubtasksForTask(task.id);
            const isExpanded = expandedTask === task.id;

            return (
              <MotiView
                key={task.id}
                from={{ opacity: 0, translateY: 10 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ delay: index * 80 }}
                style={{
                  backgroundColor: colors.card,
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: task.color ? task.color + '44' : colors.border,
                  overflow: 'hidden',
                }}
              >
                {/* Task header */}
                <TouchableOpacity
                  onPress={() => setExpandedTask(isExpanded ? null : task.id)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: 16,
                    gap: 10,
                  }}
                >
                  <View
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 6,
                      backgroundColor: task.color || colors.primary,
                    }}
                  />
                  <Text style={{ flex: 1, fontSize: 15, fontWeight: '600', color: colors.foreground }}>
                    {task.text}
                  </Text>
                  <Text style={{ fontSize: 12, color: colors.mutedForeground }}>
                    {subtasks.length} サブタスク
                  </Text>
                  <Ionicons
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={18}
                    color={colors.mutedForeground}
                  />
                </TouchableOpacity>

                {isExpanded && (
                  <View style={{ paddingHorizontal: 16, paddingBottom: 16, gap: 12 }}>
                    {/* Existing subtasks */}
                    {subtasks.map((sub) => (
                      <View
                        key={sub.id}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 8,
                          paddingLeft: 8,
                        }}
                      >
                        <View
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: 3,
                            backgroundColor: task.color || colors.primary,
                          }}
                        />
                        <Text style={{ flex: 1, fontSize: 14, color: colors.foreground }}>
                          {sub.text}
                        </Text>
                        <TouchableOpacity onPress={() => removeTask(sub.id)}>
                          <Ionicons name="close-circle-outline" size={18} color={colors.mutedForeground} />
                        </TouchableOpacity>
                      </View>
                    ))}

                    {/* Add subtask input */}
                    <View style={{ flexDirection: 'row', gap: 8 }}>
                      <TextInput
                        value={newSubtaskText}
                        onChangeText={setNewSubtaskText}
                        placeholder="サブタスクを追加..."
                        placeholderTextColor={colors.mutedForeground}
                        style={{
                          flex: 1,
                          borderWidth: 1,
                          borderColor: colors.border,
                          borderRadius: 10,
                          paddingHorizontal: 12,
                          paddingVertical: 8,
                          fontSize: 14,
                          color: colors.foreground,
                          backgroundColor: colors.background,
                        }}
                      />
                      <TouchableOpacity
                        onPress={() => handleAddSubtask(task)}
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: 10,
                          backgroundColor: colors.primary,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Ionicons name="add" size={20} color="#ffffff" />
                      </TouchableOpacity>
                    </View>

                    {/* AI suggest button */}
                    <TouchableOpacity
                      onPress={() => handleSuggest(task)}
                      disabled={isSuggesting}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                        paddingVertical: 10,
                        borderRadius: 10,
                        borderWidth: 1,
                        borderColor: colors.primary + '66',
                        backgroundColor: colors.primary + '11',
                      }}
                    >
                      {isSuggesting ? (
                        <ActivityIndicator size="small" color={colors.primary} />
                      ) : (
                        <Ionicons name="sparkles" size={16} color={colors.primary} />
                      )}
                      <Text style={{ fontSize: 13, color: colors.primary, fontWeight: '600' }}>
                        AIにサブタスクを提案してもらう
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </MotiView>
            );
          })
        )}
      </ScrollView>

      <View style={{ padding: 20, borderTopWidth: 1, borderTopColor: colors.border }}>
        <Button variant="primary" size="lg" onPress={() => setCurrentStep('scheduling')}>
          次へ（スケジュール設定）
        </Button>
      </View>
    </SafeAreaView>
  );
}
