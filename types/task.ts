export interface Task {
  id: string;
  text: string;
  duration?: 'quick' | 'long';
  priority?: 'high' | 'mid' | 'low';
  scheduledDate?: string | 'anytime';
  completed?: boolean;
  parentTaskId?: string;
  color?: string;
  createdAt: Date;
}

export const TASK_COLORS = [
  { name: 'レッド', value: '#ef4444' },
  { name: 'オレンジ', value: '#f97316' },
  { name: 'イエロー', value: '#eab308' },
  { name: 'グリーン', value: '#22c55e' },
  { name: 'シアン', value: '#06b6d4' },
  { name: 'ブルー', value: '#3b82f6' },
  { name: 'パープル', value: '#a855f7' },
  { name: 'ピンク', value: '#ec4899' },
];

export type AppStep =
  | 'greeting'
  | 'taskInput'
  | 'timeSorting'
  | 'taskBreakdown'
  | 'scheduling'
  | 'home'
  | 'prioritySorting'
  | 'focusTimer'
  | 'breakTimer'
  | 'summary'
  | 'taskList'
  | 'record'
  | 'reschedule'
  | 'settings';

export interface SessionStats {
  tasksCompleted: number;
  focusTime: number; // in seconds
}

export interface HistoryStats {
  totalTasksCompleted: number;
  totalFocusTime: number; // in seconds
  totalMood: number;
  moodCount: number;
  activityDates: string[]; // yyyy-MM-dd
}
