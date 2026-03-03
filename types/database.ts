export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '14.1'
  }
  public: {
    Tables: {
      notifications: {
        Row: {
          created_at: string
          id: string
          message: string
          read: boolean
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          message: string
          read?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          read?: boolean
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          first_login_completed: boolean
          id: string
          last_active_at: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          first_login_completed?: boolean
          id?: string
          last_active_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          first_login_completed?: boolean
          id?: string
          last_active_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tasks: {
        Row: {
          color: string | null
          completed: boolean
          created_at: string
          duration: Database['public']['Enums']['task_duration'] | null
          id: string
          parent_task_id: string | null
          priority: Database['public']['Enums']['task_priority'] | null
          scheduled_date: string | null
          text: string
          updated_at: string
          user_id: string
        }
        Insert: {
          color?: string | null
          completed?: boolean
          created_at?: string
          duration?: Database['public']['Enums']['task_duration'] | null
          id?: string
          parent_task_id?: string | null
          priority?: Database['public']['Enums']['task_priority'] | null
          scheduled_date?: string | null
          text: string
          updated_at?: string
          user_id: string
        }
        Update: {
          color?: string | null
          completed?: boolean
          created_at?: string
          duration?: Database['public']['Enums']['task_duration'] | null
          id?: string
          parent_task_id?: string | null
          priority?: Database['public']['Enums']['task_priority'] | null
          scheduled_date?: string | null
          text?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'tasks_parent_task_id_fkey'
            columns: ['parent_task_id']
            isOneToOne: false
            referencedRelation: 'tasks'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      task_duration: 'quick' | 'long'
      task_priority: 'high' | 'mid' | 'low'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
