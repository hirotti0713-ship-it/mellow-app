import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { useTaskContext } from '@/contexts/TaskContext';
import { useThemeContext } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { formatDuration } from '@/lib/utils';

const MOOD_OPTIONS = [
  { value: 1, emoji: '😔', label: 'つらい' },
  { value: 2, emoji: '😐', label: 'まあまあ' },
  { value: 3, emoji: '🙂', label: 'よかった' },
  { value: 4, emoji: '😊', label: 'とてもよかった' },
  { value: 5, emoji: '🤩', label: '最高！' },
];

export function SummaryScreen() {
  const { sessionStats, resetSession, setCurrentStep, recordMood } = useTaskContext();
  const { colors } = useThemeContext();
  const [selectedMood, setSelectedMood] = useState<number | null>(null);

  const handleMoodSelect = (mood: number) => {
    setSelectedMood(mood);
    recordMood(mood);
  };

  const handleFinish = () => {
    resetSession();
    setCurrentStep('home');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24 }}>
        {/* Header */}
        <MotiView
          from={{ opacity: 0, translateY: -20 }}
          animate={{ opacity: 1, translateY: 0 }}
          style={{ alignItems: 'center', marginBottom: 32 }}
        >
          <Ionicons name="trophy" size={56} color="#f59e0b" style={{ marginBottom: 12 }} />
          <Text style={{ fontSize: 26, fontWeight: 'bold', color: colors.foreground, marginBottom: 8 }}>
            セッション完了！
          </Text>
          <Text style={{ fontSize: 15, color: colors.mutedForeground, textAlign: 'center' }}>
            お疲れ様でした。今日もよく頑張りました！
          </Text>
        </MotiView>

        {/* Stats cards */}
        <MotiView
          from={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 200 }}
          style={{ flexDirection: 'row', gap: 12, marginBottom: 32 }}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: colors.card,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: colors.border,
              padding: 16,
              alignItems: 'center',
            }}
          >
            <Ionicons name="checkmark-circle" size={28} color={colors.success} style={{ marginBottom: 8 }} />
            <Text style={{ fontSize: 28, fontWeight: 'bold', color: colors.foreground }}>
              {sessionStats.tasksCompleted}
            </Text>
            <Text style={{ fontSize: 12, color: colors.mutedForeground }}>完了タスク</Text>
          </View>
          <View
            style={{
              flex: 1,
              backgroundColor: colors.card,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: colors.border,
              padding: 16,
              alignItems: 'center',
            }}
          >
            <Ionicons name="time" size={28} color={colors.primary} style={{ marginBottom: 8 }} />
            <Text style={{ fontSize: 22, fontWeight: 'bold', color: colors.foreground }}>
              {formatDuration(sessionStats.focusTime)}
            </Text>
            <Text style={{ fontSize: 12, color: colors.mutedForeground }}>集中時間</Text>
          </View>
        </MotiView>

        {/* Mood check */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 400 }}
          style={{
            backgroundColor: colors.card,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 20,
            marginBottom: 32,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.foreground, marginBottom: 16, textAlign: 'center' }}>
            今の気分はどうですか？
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
            {MOOD_OPTIONS.map((mood) => (
              <TouchableOpacity
                key={mood.value}
                onPress={() => handleMoodSelect(mood.value)}
                style={{
                  alignItems: 'center',
                  gap: 4,
                  opacity: selectedMood !== null && selectedMood !== mood.value ? 0.4 : 1,
                  transform: [{ scale: selectedMood === mood.value ? 1.2 : 1 }],
                }}
              >
                <Text style={{ fontSize: 28 }}>{mood.emoji}</Text>
                <Text style={{ fontSize: 10, color: colors.mutedForeground }}>{mood.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </MotiView>

        <Button variant="primary" size="lg" onPress={handleFinish}>
          ホームへ戻る
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}
