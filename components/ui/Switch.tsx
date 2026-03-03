import React from 'react';
import { Switch as RNSwitch, SwitchProps } from 'react-native';
import { useThemeContext } from '@/contexts/ThemeContext';

export function Switch({ ...props }: SwitchProps) {
  const { colors } = useThemeContext();
  return (
    <RNSwitch
      trackColor={{ false: colors.border, true: colors.primary }}
      thumbColor="#ffffff"
      {...props}
    />
  );
}
