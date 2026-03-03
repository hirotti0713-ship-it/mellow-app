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
import { useTaskContext } from '@/contexts/TaskContext';
import { useThemeContext } from '@/contexts/ThemeContext';
import { formatDuration, getTodayString } from '@/lib/utils';

export function RecordScreen() {
  const { historyStats, tasks, setCurrentStep } = useTaskContext();
  const { colors } = useThemeContext();

  const completedTasks = tasks.filter((t) => t.completed);
  const avgMood =
    historyStats.moodCount > 0
      ? (historyStats.totalMood / historyStats.moodCount).toFixed(1)
      : '—';

  const activityDates = historyStats.activityDates || [];
  const today = getTodayString();

  // 直近7日間のアクティビティ
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    return {
      date: dateStr,
      label: ['日', '月', '火', '水', '木', '金', '土'][d.getDay()],
      active: activityDates.includes(dateStr),
    };
  });

  const stats = [
    {
      icon: 'checkmark-circle' as const,
      color: colors.success,
      value: historyStats.totalTasksCompleted,
      label: '累計完了タスク',
    },
    {
      icon: 'time' as const,
      color: colors.primary,
      value: formatDuration(historyStats.totalFocusTime),
      label: '累計集中時間',
    },
    {
      icon: 'happy' as const,
      color: '#f59e0b',
      value: avgMood,
      label: '平均気分スコア',
    },
    {
      icon: 'calendar' as const,
      color: '#8b5cf6',
      value: activityDates.length,
      label: 'アクティブ日数',
    },
  ];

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
          記録
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, gap: 20 }}>
        {/* Stats grid */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}
        >
          {stats.map((stat, index) => (
            <MotiView
              key={stat.label}
              from={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 80 }}
              style={{
                width: '47%',
                backgroundColor: colors.card,
                borderRadius: 16,
                borderWidth: 1,
                borderColor: colors.border,
                padding: 16,
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Ionicons name={stat.icon} size={28} color={stat.color} />
              <Text style={{ fontSize: 22, fontWeight: 'bold', color: colors.foreground }}>
                {stat.value}
              </Text>
              <Text style={{ fontSize: 11, color: colors.mutedForeground, textAlign: 'center' }}>
                {stat.label}
              </Text>
            </MotiView>
          ))}
        </MotiView>

        {/* Weekly activity */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 300 }}
          style={{
            backgroundColor: colors.card,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 16,
          }}
        >
          <Text style={{ fontSize: 15, fontWeight: '600', color: colors.foreground, marginBottom: 16 }}>
            直近7日間のアクティビティ
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {last7Days.map((day) => (
              <View key={day.date} style={{ alignItems: 'center', gap: 6 }}>
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    backgroundColor: day.active
                      ? colors.primary
                      : day.date === today
                      ? colors.primary + '33'
                      : colors.secondary,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: day.date === today ? 2 : 0,
                    borderColor: colors.primary,
                  }}
                >
                  {day.active && (
                    <Ionicons name="checkmark" size={16} color="#ffffff" />
                  )}
                </View>
                <Text style={{ fontSize: 11, color: colors.mutedForeground }}>
                  {day.label}
                </Text>
              </View>
            ))}
          </View>
        </MotiView>

        {/* Recent completed tasks */}
        {completedTasks.length > 0 && (
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: 400 }}
            style={{
              backgroundColor: colors.card,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: colors.border,
              padding: 16,
            }}
          >
            <Text style={{ fontSize: 15, fontWeight: '600', color: colors.foreground, marginBottom: 12 }}>
              完了したタスク ({completedTasks.length})
            </Text>
            {completedTasks.slice(-10).reverse().map((task) => (
              <View
                key={task.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 10,
                  paddingVertical: 8,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.border,
                }}
              >
                <Ionicons name="checkmark-circle" size={18} color={colors.success} />
                <Text style={{ flex: 1, fontSize: 14, color: colors.mutedForeground }}>
                  {task.text}
                </Text>
              </View>
            ))}
          </MotiView>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
