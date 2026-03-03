import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { useTaskContext } from '@/contexts/TaskContext';
import { useThemeContext } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Task } from '@/types/task';

type FilterType = 'all' | 'pending' | 'completed';

export function TaskListScreen() {
  const { tasks, removeTask, updateTask, setCurrentStep } = useTaskContext();
  const { colors } = useThemeContext();
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'pending') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const handleDelete = (task: Task) => {
    Alert.alert(
      'タスクを削除',
      `「${task.text}」を削除しますか？`,
      [
        { text: 'キャンセル', style: 'cancel' },
        { text: '削除', style: 'destructive', onPress: () => removeTask(task.id) },
      ]
    );
  };

  const handleToggleComplete = (task: Task) => {
    updateTask(task.id, { completed: !task.completed });
  };

  const handleReschedule = (task: Task) => {
    setCurrentStep('reschedule');
  };

  const priorityColors = {
    high: '#ef4444',
    mid: '#f59e0b',
    low: '#22c55e',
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
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.foreground, flex: 1 }}>
          タスク一覧
        </Text>
        <Text style={{ fontSize: 13, color: colors.mutedForeground }}>
          {filteredTasks.length} 件
        </Text>
      </View>

      {/* Filter tabs */}
      <View
        style={{
          flexDirection: 'row',
          paddingHorizontal: 16,
          paddingVertical: 10,
          gap: 8,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        }}
      >
        {(['all', 'pending', 'completed'] as FilterType[]).map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => setFilter(f)}
            style={{
              paddingHorizontal: 14,
              paddingVertical: 6,
              borderRadius: 20,
              backgroundColor: filter === f ? colors.primary : colors.secondary,
            }}
          >
            <Text
              style={{
                fontSize: 13,
                fontWeight: '600',
                color: filter === f ? colors.primaryForeground : colors.foreground,
              }}
            >
              {f === 'all' ? 'すべて' : f === 'pending' ? '未完了' : '完了済み'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }}>
        {filteredTasks.length === 0 ? (
          <View style={{ alignItems: 'center', paddingVertical: 48 }}>
            <Ionicons name="checkmark-done-circle-outline" size={48} color={colors.mutedForeground} />
            <Text style={{ fontSize: 15, color: colors.mutedForeground, marginTop: 12 }}>
              タスクはありません
            </Text>
          </View>
        ) : (
          filteredTasks.map((task, index) => (
            <MotiView
              key={task.id}
              from={{ opacity: 0, translateX: -10 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{ delay: index * 40 }}
              style={{
                backgroundColor: colors.card,
                borderRadius: 14,
                borderWidth: 1,
                borderColor: task.color ? task.color + '33' : colors.border,
                padding: 14,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                opacity: task.completed ? 0.6 : 1,
              }}
            >
              {/* Complete toggle */}
              <TouchableOpacity onPress={() => handleToggleComplete(task)}>
                <Ionicons
                  name={task.completed ? 'checkmark-circle' : 'ellipse-outline'}
                  size={24}
                  color={task.completed ? colors.success : colors.mutedForeground}
                />
              </TouchableOpacity>

              {/* Task info */}
              <View style={{ flex: 1, gap: 4 }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '500',
                    color: colors.foreground,
                    textDecorationLine: task.completed ? 'line-through' : 'none',
                  }}
                >
                  {task.text}
                </Text>
                <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                  {task.duration && (
                    <View
                      style={{
                        paddingHorizontal: 8,
                        paddingVertical: 2,
                        borderRadius: 10,
                        backgroundColor: task.duration === 'quick'
                          ? colors.success + '22'
                          : colors.warning + '22',
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 11,
                          color: task.duration === 'quick' ? colors.success : '#f59e0b',
                        }}
                      >
                        {task.duration === 'quick' ? '短時間' : '長時間'}
                      </Text>
                    </View>
                  )}
                  {task.priority && (
                    <View
                      style={{
                        paddingHorizontal: 8,
                        paddingVertical: 2,
                        borderRadius: 10,
                        backgroundColor: priorityColors[task.priority] + '22',
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 11,
                          color: priorityColors[task.priority],
                        }}
                      >
                        優先度: {task.priority === 'high' ? '高' : task.priority === 'mid' ? '中' : '低'}
                      </Text>
                    </View>
                  )}
                  {task.scheduledDate && (
                    <View
                      style={{
                        paddingHorizontal: 8,
                        paddingVertical: 2,
                        borderRadius: 10,
                        backgroundColor: colors.secondary,
                      }}
                    >
                      <Text style={{ fontSize: 11, color: colors.mutedForeground }}>
                        {task.scheduledDate === 'anytime' ? 'いつでも' : task.scheduledDate}
                      </Text>
                    </View>
                  )}
                </View>
              </View>

              {/* Actions */}
              <TouchableOpacity
                onPress={() => handleDelete(task)}
                style={{ padding: 4 }}
              >
                <Ionicons name="trash-outline" size={18} color={colors.destructive} />
              </TouchableOpacity>
            </MotiView>
          ))
        )}
      </ScrollView>

      <View style={{ padding: 16, borderTopWidth: 1, borderTopColor: colors.border }}>
        <Button variant="secondary" onPress={() => setCurrentStep('reschedule')}>
          <Ionicons name="calendar-outline" size={18} color={colors.foreground} />
          <Text style={{ fontSize: 14, fontWeight: '600', color: colors.foreground }}>
            スケジュールを調整
          </Text>
        </Button>
      </View>
    </SafeAreaView>
  );
}
