import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task } from '@/types/task';
import { useThemeContext } from '@/contexts/ThemeContext';

interface TaskBubbleProps {
  task: Task;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'long';
  onPress?: () => void;
  onLongPress?: () => void;
  selected?: boolean;
}

export function TaskBubble({
  task,
  size = 'md',
  variant,
  onPress,
  onLongPress,
  selected = false,
}: TaskBubbleProps) {
  const { colors } = useThemeContext();

  const bubbleColor = task.color || colors.primary;
  const isLong = variant === 'long' || task.duration === 'long';

  const sizeMap = {
    sm: { width: 80, height: 80, fontSize: 11 },
    md: { width: 100, height: 100, fontSize: 12 },
    lg: { width: 120, height: 120, fontSize: 13 },
  };

  const { width, height, fontSize } = sizeMap[size];

  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.8}
      style={[
        {
          width: isLong ? width * 1.6 : width,
          height,
          borderRadius: isLong ? height / 2 : width / 2,
          backgroundColor: bubbleColor + '33', // 20% opacity
          borderWidth: selected ? 2 : 1,
          borderColor: selected ? bubbleColor : bubbleColor + '66',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 8,
        },
      ]}
    >
      <Text
        style={{
          fontSize,
          color: bubbleColor,
          fontWeight: '600',
          textAlign: 'center',
          lineHeight: fontSize * 1.4,
        }}
        numberOfLines={3}
      >
        {task.text}
      </Text>
    </TouchableOpacity>
  );
}
