import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { useTaskContext } from '@/contexts/TaskContext';
import { useThemeContext } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { TaskBubble } from '@/components/TaskBubble';

export function TaskInputScreen() {
  const { tasks, addTask, removeTask, setCurrentStep, getUnsortedTasks } = useTaskContext();
  const { colors } = useThemeContext();
  const [inputText, setInputText] = useState('');
  const inputRef = useRef<TextInput>(null);
  const unsortedTasks = getUnsortedTasks();

  const handleAddTask = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    addTask(trimmed);
    setInputText('');
    inputRef.current?.focus();
  };

  const handleNext = () => {
    if (unsortedTasks.length > 0) {
      setCurrentStep('timeSorting');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <MotiView
          from={{ opacity: 0, translateY: -20 }}
          animate={{ opacity: 1, translateY: 0 }}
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
            タスクを入力
          </Text>
        </MotiView>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, gap: 20 }}
          keyboardShouldPersistTaps="handled"
        >
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: 100 }}
          >
            <Text style={{ fontSize: 15, color: colors.mutedForeground, marginBottom: 16, textAlign: 'center' }}>
              今日やることを入力してください
            </Text>

            {/* Input area */}
            <View
              style={{
                flexDirection: 'row',
                gap: 8,
                backgroundColor: colors.card,
                borderRadius: 16,
                borderWidth: 1,
                borderColor: colors.border,
                padding: 12,
              }}
            >
              <TextInput
                ref={inputRef}
                value={inputText}
                onChangeText={setInputText}
                placeholder="タスクを入力..."
                placeholderTextColor={colors.mutedForeground}
                style={{
                  flex: 1,
                  fontSize: 16,
                  color: colors.foreground,
                  minHeight: 44,
                }}
                multiline
                onSubmitEditing={handleAddTask}
                returnKeyType="done"
              />
              <TouchableOpacity
                onPress={handleAddTask}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: inputText.trim() ? colors.primary : colors.border,
                  alignItems: 'center',
                  justifyContent: 'center',
                  alignSelf: 'flex-end',
                }}
              >
                <Ionicons name="add" size={24} color="#ffffff" />
              </TouchableOpacity>
            </View>
          </MotiView>

          {/* Task bubbles */}
          {unsortedTasks.length > 0 && (
            <MotiView
              from={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 200 }}
            >
              <Text style={{ fontSize: 14, fontWeight: '600', color: colors.mutedForeground, marginBottom: 12 }}>
                入力済みのタスク ({unsortedTasks.length})
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
                {unsortedTasks.map((task) => (
                  <View key={task.id} style={{ position: 'relative' }}>
                    <TaskBubble task={task} size="md" />
                    <TouchableOpacity
                      onPress={() => removeTask(task.id)}
                      style={{
                        position: 'absolute',
                        top: -4,
                        right: -4,
                        width: 22,
                        height: 22,
                        borderRadius: 11,
                        backgroundColor: colors.destructive,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ionicons name="close" size={14} color="#ffffff" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </MotiView>
          )}
        </ScrollView>

        {/* Footer */}
        {unsortedTasks.length > 0 && (
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            style={{
              padding: 20,
              borderTopWidth: 1,
              borderTopColor: colors.border,
            }}
          >
            <Button variant="primary" size="lg" onPress={handleNext}>
              次へ（所要時間を分類）
            </Button>
          </MotiView>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
