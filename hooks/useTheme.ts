import { useState, useEffect, useCallback } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@/constants/storage';
import { Colors } from '@/constants/colors';

type Theme = 'light' | 'dark' | 'system';

export function useTheme() {
  const systemScheme = useColorScheme();
  const [theme, setThemeState] = useState<Theme>('system');

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEYS.THEME).then((saved) => {
      if (saved === 'light' || saved === 'dark' || saved === 'system') {
        setThemeState(saved);
      }
    });
  }, []);

  const setTheme = useCallback(async (newTheme: Theme) => {
    setThemeState(newTheme);
    await AsyncStorage.setItem(STORAGE_KEYS.THEME, newTheme);
  }, []);

  const resolvedScheme = theme === 'system' ? (systemScheme ?? 'light') : theme;
  const isDark = resolvedScheme === 'dark';
  const colors = isDark ? Colors.dark : Colors.light;

  return { theme, setTheme, isDark, colors };
}
