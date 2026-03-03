/**
 * アプリ全体で使用するカラーパレット
 * ライト / ダークモード両対応
 */
export const Colors = {
  light: {
    background: '#ffffff',
    card: '#f8f9fa',
    foreground: '#0f172a',
    mutedForeground: '#64748b',
    primary: '#6366f1',
    primaryForeground: '#ffffff',
    secondary: '#f1f5f9',
    secondaryForeground: '#0f172a',
    border: '#e2e8f0',
    destructive: '#ef4444',
    accent: '#f1f5f9',
    muted: '#f1f5f9',
    success: '#22c55e',
    warning: '#f59e0b',
  },
  dark: {
    background: '#0f172a',
    card: '#1e293b',
    foreground: '#f8fafc',
    mutedForeground: '#94a3b8',
    primary: '#818cf8',
    primaryForeground: '#ffffff',
    secondary: '#1e293b',
    secondaryForeground: '#f8fafc',
    border: '#334155',
    destructive: '#f87171',
    accent: '#1e293b',
    muted: '#1e293b',
    success: '#4ade80',
    warning: '#fbbf24',
  },
} as const;

export type ColorScheme = 'light' | 'dark';
