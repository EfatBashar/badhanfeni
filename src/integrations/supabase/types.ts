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
      announcements: {
        Row: {
          created_at: string
          id: string
          image_url: string | null
          image_urls: string[]
          is_active: boolean
          message: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url?: string | null
          image_urls?: string[]
          is_active?: boolean
          message: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string | null
          image_urls?: string[]
          is_active?: boolean
          message?: string
          updated_at?: string
        }
        Relationships: []
      }
      blood_requests: {
        Row: {
          blood_group: string
          contact_phone: string
          created_at: string
          hemoglobin: number | null
          hospital: string
          id: string
          notes: string | null
          patient_name: string
          status: string
          units_needed: number
        }
        ComputedFields: never
        Insert: {
          blood_group: string
          contact_phone: string
          created_at?: string
          hemoglobin?: number | null
          hospital: string
          id?: string
          notes?: string | null
          patient_name: string
          status?: string
          units_needed?: number
        }
        Update: {
          blood_group?: string
          contact_phone?: string
          created_at?: string
          hemoglobin?: number | null
          hospital?: string
          id?: string
          notes?: string | null
          patient_name?: string
          status?: string
          units_needed?: number
        }
        Relationships: []
      }
      committee_members: {
        Row: {
          blood_group: string
          created_at: string
          department: string | null
          id: string
          name: string
          phone: string
          role: string
          session: string | null
        }
        ComputedFields: never
        Insert: {
          blood_group: string
          created_at?: string
          department?: string | null
          id?: string
          name: string
          phone: string
          role: string
          session?: string | null
        }
        Update: {
          blood_group?: string
          created_at?: string
          department?: string | null
          id?: string
          name?: string
          phone?: string
          role?: string
          session?: string | null
        }
        Relationships: []
      }
      donors: {
        Row: {
          blood_group: string
          created_at: string
          gender: string
          id: string
          is_visible: boolean
          last_donation: string | null
          name: string
          phone: string
          total_donations: number
        }
        ComputedFields: never
        Insert: {
          blood_group: string
          created_at?: string
          gender?: string
          id?: string
          is_visible?: boolean
          last_donation?: string | null
          name: string
          phone: string
          total_donations?: number
        }
        Update: {
          blood_group?: string
          created_at?: string
          gender?: string
          id?: string
          is_visible?: boolean
          last_donation?: string | null
          name?: string
          phone?: string
          total_donations?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          blood_group: string
          created_at: string
          id: string
          name: string | null
          phone: string
        }
        ComputedFields: never
        Insert: {
          blood_group: string
          created_at?: string
          id: string
          name?: string | null
          phone: string
        }
        Update: {
          blood_group?: string
          created_at?: string
          id?: string
          name?: string | null
          phone?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          user_id?: string | null
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          user_id?: string | null
        }
        Relationships: []
      }
      quiz_scores: {
        Row: {
          created_at: string
          id: string
          name: string
          score: number
          total: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          score: number
          total: number
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          score?: number
          total?: number
        }
        Relationships: []
      }
    }
    Views: {
      donors_public: {
        Row: {
          blood_group: string | null
          created_at: string | null
          gender: string | null
          id: string | null
          is_visible: boolean | null
          last_donation: string | null
          name: string | null
          total_donations: number | null
        }
        ComputedFields: never
        Insert: {
          blood_group?: string | null
          created_at?: string | null
          gender?: string | null
          id?: string | null
          is_visible?: boolean | null
          last_donation?: string | null
          name?: string | null
          total_donations?: number | null
        }
        Update: {
          blood_group?: string | null
          created_at?: string | null
          gender?: string | null
          id?: string | null
          is_visible?: boolean | null
          last_donation?: string | null
          name?: string | null
          total_donations?: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      register_public_donor: {
        Args: {
          _blood_group: string
          _gender: string
          _name: string
          _phone: string
        }
        Returns: undefined
      }
      update_donor_last_donation: {
        Args: { _donor_id: string; _last_donation: string }
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
