import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { useTaskContext } from '@/contexts/TaskContext';
import { useAuth } from '@/contexts/AuthContext';
import { useThemeContext } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';

export function HomeScreen() {
  const { setCurrentStep, getPendingTasks } = useTaskContext();
  const { signOut } = useAuth();
  const { colors } = useThemeContext();
  const pendingTasks = getPendingTasks();

  const handleStartTask = () => {
    if (pendingTasks.length > 0) {
      setCurrentStep('prioritySorting');
    } else {
      Alert.alert('', '今残っているタスクはありません！素晴らしい');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header buttons */}
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ type: 'timing', duration: 400, delay: 600 }}
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingHorizontal: 16,
          paddingTop: 8,
          gap: 8,
        }}
      >
        <TouchableOpacity
          onPress={() => setCurrentStep('settings')}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="settings-outline" size={22} color={colors.mutedForeground} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => signOut()}
          style={{
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 20,
          }}
        >
          <Text style={{ fontSize: 13, color: colors.mutedForeground }}>ログアウト</Text>
        </TouchableOpacity>
      </MotiView>

      {/* Decorative bubbles */}
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} pointerEvents="none">
        <MotiView
          from={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          style={{
            position: 'absolute',
            top: 80,
            left: 20,
            width: 120,
            height: 120,
            borderRadius: 60,
            backgroundColor: colors.primary,
          }}
        />
        <MotiView
          from={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ delay: 200 }}
          style={{
            position: 'absolute',
            bottom: 120,
            right: 20,
            width: 160,
            height: 160,
            borderRadius: 80,
            backgroundColor: colors.primary,
          }}
        />
      </View>

      {/* Main content */}
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 }}>
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 600 }}
          style={{ marginBottom: 24 }}
        >
          <Text style={{ fontSize: 16, color: colors.mutedForeground, textAlign: 'center' }}>
            まずここを押すことがあなたの仕事です
          </Text>
        </MotiView>

        {/* Large start button */}
        <MotiView
          from={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 200 }}
        >
          <TouchableOpacity
            onPress={handleStartTask}
            activeOpacity={0.85}
            style={{
              width: 220,
              height: 220,
              borderRadius: 110,
              backgroundColor: colors.primary,
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: colors.primary,
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.4,
              shadowRadius: 20,
              elevation: 12,
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: '600', color: colors.primaryForeground }}>
              タスクを始める
            </Text>
            {pendingTasks.length > 0 && (
              <Text style={{ fontSize: 13, color: colors.primaryForeground, opacity: 0.8, marginTop: 4 }}>
                {pendingTasks.length} タスク待機中
              </Text>
            )}
          </TouchableOpacity>
        </MotiView>

        {/* Secondary menu */}
        <MotiView
          from={{ opacity: 0, translateY: 30 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 500, delay: 400 }}
          style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginTop: 40 }}
        >
          <Button
            variant="secondary"
            onPress={() => setCurrentStep('taskInput')}
            style={{ flexDirection: 'row', gap: 6, paddingHorizontal: 20, paddingVertical: 12 }}
          >
            <Ionicons name="add" size={18} color={colors.foreground} />
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.foreground }}>タスクの追加</Text>
          </Button>
          <Button
            variant="secondary"
            onPress={() => setCurrentStep('taskList')}
            style={{ flexDirection: 'row', gap: 6, paddingHorizontal: 20, paddingVertical: 12 }}
          >
            <Ionicons name="checkmark-circle-outline" size={18} color={colors.foreground} />
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.foreground }}>タスクの確認</Text>
          </Button>
          <Button
            variant="secondary"
            onPress={() => setCurrentStep('record')}
            style={{ flexDirection: 'row', gap: 6, paddingHorizontal: 20, paddingVertical: 12 }}
          >
            <Ionicons name="bar-chart-outline" size={18} color={colors.foreground} />
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.foreground }}>記録</Text>
          </Button>
        </MotiView>
      </View>
    </SafeAreaView>
  );
}
