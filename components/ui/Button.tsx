import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TouchableOpacityProps,
} from 'react-native';
import { useThemeContext } from '@/contexts/ThemeContext';

type Variant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'outline';
type Size = 'sm' | 'md' | 'lg' | 'icon';

interface ButtonProps extends TouchableOpacityProps {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  children: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  children,
  style,
  textStyle,
  disabled,
  ...props
}: ButtonProps) {
  const { colors } = useThemeContext();

  const containerStyle: ViewStyle = {
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    opacity: disabled || loading ? 0.5 : 1,
    ...(size === 'sm' && { paddingHorizontal: 12, paddingVertical: 6 }),
    ...(size === 'md' && { paddingHorizontal: 16, paddingVertical: 10 }),
    ...(size === 'lg' && { paddingHorizontal: 24, paddingVertical: 14 }),
    ...(size === 'icon' && { width: 40, height: 40 }),
    ...(variant === 'primary' && { backgroundColor: colors.primary }),
    ...(variant === 'secondary' && { backgroundColor: colors.secondary }),
    ...(variant === 'ghost' && { backgroundColor: 'transparent' }),
    ...(variant === 'destructive' && { backgroundColor: colors.destructive }),
    ...(variant === 'outline' && {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: colors.border,
    }),
  };

  const labelStyle: TextStyle = {
    fontWeight: '600',
    ...(size === 'sm' && { fontSize: 13 }),
    ...(size === 'md' && { fontSize: 15 }),
    ...(size === 'lg' && { fontSize: 16 }),
    ...(variant === 'primary' && { color: colors.primaryForeground }),
    ...(variant === 'secondary' && { color: colors.secondaryForeground }),
    ...(variant === 'ghost' && { color: colors.foreground }),
    ...(variant === 'destructive' && { color: '#ffffff' }),
    ...(variant === 'outline' && { color: colors.foreground }),
  };

  return (
    <TouchableOpacity
      style={[containerStyle, style]}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? colors.primaryForeground : colors.primary}
        />
      ) : typeof children === 'string' ? (
        <Text style={[labelStyle, textStyle]}>{children}</Text>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
}
