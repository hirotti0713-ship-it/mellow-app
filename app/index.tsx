import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useAuth } from '@/contexts/AuthContext';
import { TaskProvider, useTaskContext } from '@/contexts/TaskContext';
import { useThemeContext } from '@/contexts/ThemeContext';

// Screens
import { AuthScreen } from '@/components/screens/AuthScreen';
import { GreetingScreen } from '@/components/screens/GreetingScreen';
import { HomeScreen } from '@/components/screens/HomeScreen';
import { TaskInputScreen } from '@/components/screens/TaskInputScreen';
import { TimeSortingScreen } from '@/components/screens/TimeSortingScreen';
import { TaskBreakdownScreen } from '@/components/screens/TaskBreakdownScreen';
import { SchedulingScreen } from '@/components/screens/SchedulingScreen';
import { PrioritySortingScreen } from '@/components/screens/PrioritySortingScreen';
import { FocusTimerScreen } from '@/components/screens/FocusTimerScreen';
import { BreakTimerScreen } from '@/components/screens/BreakTimerScreen';
import { SummaryScreen } from '@/components/screens/SummaryScreen';
import { TaskListScreen } from '@/components/screens/TaskListScreen';
import { RecordScreen } from '@/components/screens/RecordScreen';
import { RescheduleScreen } from '@/components/screens/RescheduleScreen';
import { SettingsScreen } from '@/components/screens/SettingsScreen';

/**
 * 認証済みユーザー向けのメインアプリ
 * currentStep に基づいて画面を切り替える（Webアプリと同じSPA的な設計）
 */
function AppContent() {
  const { currentStep, isLoading } = useTaskContext();
  const { colors } = useThemeContext();

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  switch (currentStep) {
    case 'greeting':
      return <GreetingScreen />;
    case 'taskInput':
      return <TaskInputScreen />;
    case 'timeSorting':
      return <TimeSortingScreen />;
    case 'taskBreakdown':
      return <TaskBreakdownScreen />;
    case 'scheduling':
      return <SchedulingScreen />;
    case 'home':
      return <HomeScreen />;
    case 'prioritySorting':
      return <PrioritySortingScreen />;
    case 'focusTimer':
      return <FocusTimerScreen />;
    case 'breakTimer':
      return <BreakTimerScreen />;
    case 'summary':
      return <SummaryScreen />;
    case 'taskList':
      return <TaskListScreen />;
    case 'record':
      return <RecordScreen />;
    case 'reschedule':
      return <RescheduleScreen />;
    case 'settings':
      return <SettingsScreen />;
    default:
      return <GreetingScreen />;
  }
}

/**
 * ルートコンポーネント
 * 認証状態に基づいてAuthScreenまたはAppContentを表示
 */
export default function Index() {
  const { user, loading } = useAuth();
  const { colors } = useThemeContext();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}
