import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
  useEffect,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task, AppStep, SessionStats, HistoryStats } from '@/types/task';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import { STORAGE_KEYS } from '@/constants/storage';
import { generateUUID, getTodayString } from '@/lib/utils';

interface TaskContextType {
  tasks: Task[];
  currentStep: AppStep;
  currentTask: Task | null;
  sessionStats: SessionStats;
  historyStats: HistoryStats;
  focusTime: number;
  breakTime: number;
  isReturningUser: boolean;
  isFirstLogin: boolean;
  isLoading: boolean;
  markFirstLoginCompleted: () => Promise<void>;
  addTask: (text: string) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  removeTask: (id: string) => void;
  setCurrentStep: (step: AppStep) => void;
  setCurrentTask: (task: Task | null) => void;
  completeCurrentTask: () => void;
  incrementFocusTime: () => void;
  incrementBreakTime: () => void;
  resetSession: () => void;
  resetBreakTime: () => void;
  getTasksByDuration: (duration: 'quick' | 'long') => Task[];
  getUnsortedTasks: () => Task[];
  getUnscheduledTasks: () => Task[];
  getScheduledTasksForDate: (date: string) => Task[];
  getPendingTasks: () => Task[];
  getSubtasksForTask: (parentId: string) => Task[];
  addTaskWithDetails: (text: string, details: Partial<Task>) => void;
  recordMood: (mood: number) => void;
  recordFocusCompletion: () => void;
}

const defaultHistoryStats: HistoryStats = {
  totalTasksCompleted: 0,
  totalFocusTime: 0,
  totalMood: 0,
  moodCount: 0,
  activityDates: [],
};

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentStep, setCurrentStep] = useState<AppStep>('greeting');
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [focusTime, setFocusTime] = useState(0);
  const [breakTime, setBreakTime] = useState(0);
  const [isReturningUser, setIsReturningUser] = useState(false);
  const [isFirstLogin, setIsFirstLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [sessionStats, setSessionStats] = useState<SessionStats>({
    tasksCompleted: 0,
    focusTime: 0,
  });
  const [historyStats, setHistoryStats] = useState<HistoryStats>(defaultHistoryStats);

  // AsyncStorage から履歴統計を読み込む
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEYS.HISTORY_STATS).then((saved) => {
      if (saved) {
        try {
          setHistoryStats(JSON.parse(saved));
        } catch {
          // パース失敗時はデフォルト値を使用
        }
      }
    });
  }, []);

  // ユーザーログイン時に Supabase からデータを読み込む
  useEffect(() => {
    if (!user) {
      setIsLoading(false);
      return;
    }

    const loadData = async () => {
      setIsLoading(true);

      const [tasksResult, profileResult] = await Promise.all([
        supabase
          .from('tasks')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: true }),
        supabase
          .from('profiles')
          .select('*')
          .eq('user_id', user.id)
          .single(),
      ]);

      if (tasksResult.error) {
        console.error('Error loading tasks:', tasksResult.error);
      } else if (tasksResult.data && tasksResult.data.length > 0) {
        const loadedTasks: Task[] = tasksResult.data.map((t) => ({
          id: t.id,
          text: t.text,
          duration: t.duration as 'quick' | 'long' | undefined,
          priority: t.priority as 'high' | 'mid' | 'low' | undefined,
          scheduledDate: t.scheduled_date || undefined,
          completed: t.completed,
          parentTaskId: t.parent_task_id || undefined,
          color: t.color || undefined,
          createdAt: new Date(t.created_at),
        }));
        setTasks(loadedTasks);
        setIsReturningUser(true);
      } else {
        setIsReturningUser(false);
      }

      if (profileResult.error && profileResult.error.code === 'PGRST116') {
        // プロフィールが存在しない = 初回ログイン
        setIsFirstLogin(true);
        await supabase.from('profiles').insert({
          user_id: user.id,
          first_login_completed: false,
        });
      } else if (profileResult.data) {
        setIsFirstLogin(!profileResult.data.first_login_completed);
      }

      setIsLoading(false);
    };

    loadData();
  }, [user]);

  const markFirstLoginCompleted = useCallback(async () => {
    if (!user) return;
    setIsFirstLogin(false);
    await supabase
      .from('profiles')
      .update({ first_login_completed: true })
      .eq('user_id', user.id);
  }, [user]);

  const saveTaskToSupabase = useCallback(
    async (task: Task) => {
      if (!user) return;
      const { error } = await supabase.from('tasks').upsert({
        id: task.id,
        user_id: user.id,
        text: task.text,
        duration: task.duration || null,
        priority: task.priority || null,
        scheduled_date: task.scheduledDate || null,
        completed: task.completed || false,
        parent_task_id: task.parentTaskId || null,
        color: task.color || null,
      });
      if (error) console.error('Error saving task:', error);
    },
    [user]
  );

  const deleteTaskFromSupabase = useCallback(
    async (taskId: string) => {
      if (!user) return;
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId)
        .eq('user_id', user.id);
      if (error) console.error('Error deleting task:', error);
    },
    [user]
  );

  const saveHistoryStats = useCallback(async (stats: HistoryStats) => {
    await AsyncStorage.setItem(STORAGE_KEYS.HISTORY_STATS, JSON.stringify(stats));
  }, []);

  const addTask = useCallback(
    (text: string) => {
      const newTask: Task = { id: generateUUID(), text, createdAt: new Date() };
      setTasks((prev) => [...prev, newTask]);
      saveTaskToSupabase(newTask);
    },
    [saveTaskToSupabase]
  );

  const addTaskWithDetails = useCallback(
    (text: string, details: Partial<Task>) => {
      const newTask: Task = {
        id: details.id || generateUUID(),
        text,
        createdAt: new Date(),
        ...details,
      };
      setTasks((prev) => [...prev, newTask]);
      saveTaskToSupabase(newTask);
    },
    [saveTaskToSupabase]
  );

  const updateTask = useCallback(
    (id: string, updates: Partial<Task>) => {
      setTasks((prev) => {
        const updated = prev.map((task) =>
          task.id === id ? { ...task, ...updates } : task
        );
        const updatedTask = updated.find((t) => t.id === id);
        if (updatedTask) saveTaskToSupabase(updatedTask);
        return updated;
      });
    },
    [saveTaskToSupabase]
  );

  const removeTask = useCallback(
    (id: string) => {
      setTasks((prev) => prev.filter((task) => task.id !== id));
      deleteTaskFromSupabase(id);
    },
    [deleteTaskFromSupabase]
  );

  const completeCurrentTask = useCallback(() => {
    if (currentTask) {
      updateTask(currentTask.id, { completed: true });
      setSessionStats((prev) => ({
        ...prev,
        tasksCompleted: prev.tasksCompleted + 1,
      }));
      setHistoryStats((prev) => {
        const updated = { ...prev, totalTasksCompleted: prev.totalTasksCompleted + 1 };
        saveHistoryStats(updated);
        return updated;
      });
      setCurrentTask(null);
    }
  }, [currentTask, updateTask, saveHistoryStats]);

  const incrementFocusTime = useCallback(() => {
    setFocusTime((prev) => prev + 1);
    setSessionStats((prev) => ({ ...prev, focusTime: prev.focusTime + 1 }));
    setHistoryStats((prev) => {
      const updated = { ...prev, totalFocusTime: prev.totalFocusTime + 1 };
      saveHistoryStats(updated);
      return updated;
    });
  }, [saveHistoryStats]);

  const incrementBreakTime = useCallback(() => {
    setBreakTime((prev) => prev + 1);
  }, []);

  const resetSession = useCallback(() => {
    setSessionStats({ tasksCompleted: 0, focusTime: 0 });
    setFocusTime(0);
    setBreakTime(0);
    setCurrentTask(null);
  }, []);

  const resetBreakTime = useCallback(() => {
    setBreakTime(0);
  }, []);

  const getTasksByDuration = useCallback(
    (duration: 'quick' | 'long') => tasks.filter((t) => t.duration === duration),
    [tasks]
  );

  const getUnsortedTasks = useCallback(
    () => tasks.filter((t) => !t.duration),
    [tasks]
  );

  const getUnscheduledTasks = useCallback(
    () => tasks.filter((t) => t.duration && !t.scheduledDate),
    [tasks]
  );

  const getScheduledTasksForDate = useCallback(
    (date: string) => tasks.filter((t) => t.scheduledDate === date),
    [tasks]
  );

  const getPendingTasks = useCallback(
    () => tasks.filter((t) => !t.completed && t.scheduledDate),
    [tasks]
  );

  const getSubtasksForTask = useCallback(
    (parentId: string) => tasks.filter((t) => t.parentTaskId === parentId),
    [tasks]
  );

  const recordMood = useCallback(
    (mood: number) => {
      setHistoryStats((prev) => {
        const updated = {
          ...prev,
          totalMood: prev.totalMood + mood,
          moodCount: prev.moodCount + 1,
        };
        saveHistoryStats(updated);
        return updated;
      });
    },
    [saveHistoryStats]
  );

  const recordFocusCompletion = useCallback(() => {
    const today = getTodayString();
    setHistoryStats((prev) => {
      const dates = prev.activityDates || [];
      if (!dates.includes(today)) {
        const updated = { ...prev, activityDates: [...dates, today] };
        saveHistoryStats(updated);
        return updated;
      }
      return prev;
    });
  }, [saveHistoryStats]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        currentStep,
        currentTask,
        sessionStats,
        historyStats,
        focusTime,
        breakTime,
        isReturningUser,
        isFirstLogin,
        isLoading,
        markFirstLoginCompleted,
        addTask,
        updateTask,
        removeTask,
        setCurrentStep,
        setCurrentTask,
        completeCurrentTask,
        incrementFocusTime,
        incrementBreakTime,
        resetSession,
        resetBreakTime,
        getTasksByDuration,
        getUnsortedTasks,
        getUnscheduledTasks,
        getScheduledTasksForDate,
        getPendingTasks,
        getSubtasksForTask,
        addTaskWithDetails,
        recordMood,
        recordFocusCompletion,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTaskContext must be used within a TaskProvider');
  return context;
}
