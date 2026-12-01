export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      admin_bypass_audit: {
        Row: {
          created_at: string
          email: string
          function_name: string
          id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          function_name: string
          id?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          function_name?: string
          id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      admin_emails: {
        Row: {
          created_at: string
          created_by: string | null
          email: string
          id: string
          note: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          email: string
          id?: string
          note?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          email?: string
          id?: string
          note?: string
        }
        Relationships: []
      }
      analysis_usage: {
        Row: {
          created_at: string
          id: string
          used_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          used_date?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          used_date?: string
          user_id?: string
        }
        Relationships: []
      }
      analyzed_articles: {
        Row: {
          bias_score: number
          created_at: string
          id: string
          red_flag: string
          source: string
          submitted_by: string | null
          summary: string
          title: string
          url: string
          view_count: number
          vindicate_count: number
        }
        ComputedFields: never
        Insert: {
          bias_score?: number
          created_at?: string
          id?: string
          red_flag?: string
          source?: string
          submitted_by?: string | null
          summary?: string
          title?: string
          url: string
          view_count?: number
          vindicate_count?: number
        }
        Update: {
          bias_score?: number
          created_at?: string
          id?: string
          red_flag?: string
          source?: string
          submitted_by?: string | null
          summary?: string
          title?: string
          url?: string
          view_count?: number
          vindicate_count?: number
        }
        Relationships: []
      }
      analyzed_articles_premium: {
        Row: {
          article_id: string
          created_at: string
          hidden_angle: string
          pro_deep_dive: Json | null
        }
        ComputedFields: never
        Insert: {
          article_id: string
          created_at?: string
          hidden_angle?: string
          pro_deep_dive?: Json | null
        }
        Update: {
          article_id?: string
          created_at?: string
          hidden_angle?: string
          pro_deep_dive?: Json | null
        }
        Relationships: []
      }
      article_analysis_cache: {
        Row: {
          analysis: NonNullable<Json>
          cache_key: string
          created_at: string
          language: string
          url: string
        }
        ComputedFields: never
        Insert: {
          analysis: NonNullable<Json>
          cache_key: string
          created_at?: string
          language?: string
          url: string
        }
        Update: {
          analysis?: NonNullable<Json>
          cache_key?: string
          created_at?: string
          language?: string
          url?: string
        }
        Relationships: []
      }
      article_likes: {
        Row: {
          article_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          article_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_likes_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "analyzed_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          session_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_sessions: {
        Row: {
          created_at: string
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      chat_usage: {
        Row: {
          created_at: string
          id: string
          usage_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          usage_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          usage_type?: string
          user_id?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          expires_at: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      featured_article_likes: {
        Row: {
          created_at: string
          featured_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          featured_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          featured_id?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      news_items: {
        Row: {
          categories: string[]
          feed_key: string
          fetched_at: string
          id: string
          published_at: string
          regions: string[]
          snippet: string
          source: string
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          categories?: string[]
          feed_key: string
          fetched_at?: string
          id?: string
          published_at: string
          regions?: string[]
          snippet?: string
          source: string
          title: string
          url: string
        }
        Update: {
          categories?: string[]
          feed_key?: string
          fetched_at?: string
          id?: string
          published_at?: string
          regions?: string[]
          snippet?: string
          source?: string
          title?: string
          url?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          from_user: string
          id: string
          read: boolean
          thread_id: string
          thread_title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_user: string
          id?: string
          read?: boolean
          thread_id: string
          thread_title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          from_user?: string
          id?: string
          read?: boolean
          thread_id?: string
          thread_title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      payment_consents: {
        Row: {
          consent_text: string
          consent_type: string
          consent_version: string
          created_at: string
          id: string
          ip_address: string | null
          metadata: Json | null
          price_id: string | null
          tier: string | null
          user_agent: string | null
          user_email: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consent_text: string
          consent_type: string
          consent_version?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          price_id?: string | null
          tier?: string | null
          user_agent?: string | null
          user_email: string
          user_id: string
        }
        Update: {
          consent_text?: string
          consent_type?: string
          consent_version?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          price_id?: string | null
          tier?: string | null
          user_agent?: string | null
          user_email?: string
          user_id?: string
        }
        Relationships: []
      }
      price_alerts: {
        Row: {
          asset_name: string
          asset_type: string
          created_at: string
          direction: string
          id: string
          target_price: number
          ticker: string
          triggered: boolean
          triggered_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset_name?: string
          asset_type?: string
          created_at?: string
          direction: string
          id?: string
          target_price: number
          ticker: string
          triggered?: boolean
          triggered_at?: string | null
          user_id: string
        }
        Update: {
          asset_name?: string
          asset_type?: string
          created_at?: string
          direction?: string
          id?: string
          target_price?: number
          ticker?: string
          triggered?: boolean
          triggered_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          count: number
          key: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          key: string
          window_start: string
        }
        Update: {
          count?: number
          key?: string
          window_start?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      trial_audit_log: {
        Row: {
          action: string
          created_at: string
          id: string
          ip_address: string | null
          metadata: Json | null
          trial_end_date: string | null
          trial_start_date: string | null
          user_agent: string | null
          user_email: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          trial_end_date?: string | null
          trial_start_date?: string | null
          user_agent?: string | null
          user_email: string
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          trial_end_date?: string | null
          trial_start_date?: string | null
          user_agent?: string | null
          user_email?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_settings: {
        Row: {
          anonymous_mode: boolean
          avatar_url: string | null
          created_at: string
          display_name: string
          id: string
          language: string
          pro_tour_completed: boolean
          pro_trial_active: boolean
          trial_end_date: string | null
          trial_start_date: string | null
          trial_used: boolean
          tutorial_completed: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          anonymous_mode?: boolean
          avatar_url?: string | null
          created_at?: string
          display_name?: string
          id?: string
          language?: string
          pro_tour_completed?: boolean
          pro_trial_active?: boolean
          trial_end_date?: string | null
          trial_start_date?: string | null
          trial_used?: boolean
          tutorial_completed?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          anonymous_mode?: boolean
          avatar_url?: string | null
          created_at?: string
          display_name?: string
          id?: string
          language?: string
          pro_tour_completed?: boolean
          pro_trial_active?: boolean
          trial_end_date?: string | null
          trial_start_date?: string | null
          trial_used?: boolean
          tutorial_completed?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      watchlist_stocks: {
        Row: {
          created_at: string
          id: string
          name: string
          sector: string
          signal: string
          ticker: string
          watchlist_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          sector?: string
          signal?: string
          ticker: string
          watchlist_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          sector?: string
          signal?: string
          ticker?: string
          watchlist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "watchlist_stocks_watchlist_id_fkey"
            columns: ["watchlist_id"]
            isOneToOne: false
            referencedRelation: "watchlists"
            referencedColumns: ["id"]
          },
        ]
      }
      watchlists: {
        Row: {
          created_at: string
          description: string
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          name: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      check_rate_limit: {
        Args: { p_key: string; p_limit: number; p_window_seconds: number }
        Returns: boolean
      }
      create_price_alert_checked: {
        Args: {
          _asset_name: string
          _asset_type: string
          _direction: string
          _target_price: number
          _ticker: string
          _tier: string
          _user_id: string
        }
        Returns: {
          asset_name: string
          asset_type: string
          created_at: string
          direction: string
          id: string
          target_price: number
          ticker: string
          triggered: boolean
          triggered_at: string | null
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "price_alerts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_featured_like_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          featured_id: string
          like_count: number
        }[]
      }
      get_trending_stocks: {
        Args: { _since: string }
        Returns: {
          name: string
          ticker: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin_email: { Args: { _email: string }; Returns: boolean }
      log_admin_bypass: {
        Args: { _email: string; _function_name: string; _user_id: string }
        Returns: undefined
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      reserve_daily_usage: {
        Args: { p_requirements: Json; p_user_id: string }
        Returns: boolean
      }
      send_notification: {
        Args: {
          _from_user: string
          _target_user_id: string
          _thread_id: string
          _thread_title: string
          _type: string
        }
        Returns: undefined
      }
      toggle_article_like: { Args: { _article_id: string }; Returns: boolean }
      toggle_featured_like: { Args: { _featured_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
