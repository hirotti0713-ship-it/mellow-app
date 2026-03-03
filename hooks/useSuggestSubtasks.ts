import { useMutation } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';

interface SuggestSubtasksResponse {
  suggestions: string[];
}

export function useSuggestSubtasks() {
  return useMutation({
    mutationFn: async (taskText: string): Promise<string[]> => {
      const { data, error } = await supabase.functions.invoke<SuggestSubtasksResponse>(
        'suggest-subtasks',
        { body: { taskText } }
      );

      if (error) {
        console.error('Error calling suggest-subtasks:', error);
        throw error;
      }

      return data?.suggestions ?? [];
    },
  });
}
