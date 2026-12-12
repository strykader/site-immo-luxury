export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      properties: {
        Row: {
          id: string
          title: string
          description: string | null
          prix_dinar: number | null
          surface_m2: number | null
          nb_pieces: number | null
          nb_chambres: number | null
          nb_sdb: number | null
          status: string
          image_url: string | null
          locality_id: string | null
          typology_id: string | null
          property_type_id: string | null
          exact_address: string | null
          nb_rooms: number | null
          nb_bathrooms: number | null
          floor_number: number | null
          has_elevator: boolean | null
          has_parking: boolean | null
          year_built: number | null
          energy_class: string | null
          is_furnished: boolean | null
          available_from: string | null
          contact_phone: string | null
          contact_email: string | null
          created_at: string
          updated_at: string | null
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          prix_dinar?: number | null
          surface_m2?: number | null
          nb_pieces?: number | null
          nb_chambres?: number | null
          nb_sdb?: number | null
          status?: string
          image_url?: string | null
          locality_id?: string | null
          typology_id?: string | null
          property_type_id?: string | null
          exact_address?: string | null
          nb_rooms?: number | null
          nb_bathrooms?: number | null
          floor_number?: number | null
          has_elevator?: boolean | null
          has_parking?: boolean | null
          year_built?: number | null
          energy_class?: string | null
          is_furnished?: boolean | null
          available_from?: string | null
          contact_phone?: string | null
          contact_email?: string | null
          created_at?: string
          updated_at?: string | null
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          prix_dinar?: number | null
          surface_m2?: number | null
          nb_pieces?: number | null
          nb_chambres?: number | null
          nb_sdb?: number | null
          status?: string
          image_url?: string | null
          locality_id?: string | null
          typology_id?: string | null
          property_type_id?: string | null
          exact_address?: string | null
          nb_rooms?: number | null
          nb_bathrooms?: number | null
          floor_number?: number | null
          has_elevator?: boolean | null
          has_parking?: boolean | null
          year_built?: number | null
          energy_class?: string | null
          is_furnished?: boolean | null
          available_from?: string | null
          contact_phone?: string | null
          contact_email?: string | null
          created_at?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "properties_locality_id_fkey"
            columns: ["locality_id"]
            isOneToOne: false
            referencedRelation: "localities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_typology_id_fkey"
            columns: ["typology_id"]
            isOneToOne: false
            referencedRelation: "typologies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_property_type_id_fkey"
            columns: ["property_type_id"]
            isOneToOne: false
            referencedRelation: "property_types"
            referencedColumns: ["id"]
          }
        ]
      }
      localities: {
        Row: {
          id: string
          name: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          created_at?: string
        }
        Relationships: []
      }
      typologies: {
        Row: {
          id: string
          name: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          created_at?: string
        }
        Relationships: []
      }
      property_types: {
        Row: {
          id: string
          name: string
          description: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          created_at?: string
        }
        Relationships: []
      }
      amenities: {
        Row: {
          id: string
          name: string
          icon: string | null
          category: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          icon?: string | null
          category?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          icon?: string | null
          category?: string | null
          created_at?: string
        }
        Relationships: []
      }
      property_amenities: {
        Row: {
          property_id: string
          amenity_id: string
        }
        Insert: {
          property_id: string
          amenity_id: string
        }
        Update: {
          property_id?: string
          amenity_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_amenities_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_amenities_amenity_id_fkey"
            columns: ["amenity_id"]
            isOneToOne: false
            referencedRelation: "amenities"
            referencedColumns: ["id"]
          }
        ]
      }
      shared_admin_sessions: {
        Row: {
          id: string
          user_id: string | null
          session_token: string
          email_verified: boolean
          verification_code: string | null
          verification_expires_at: string | null
          last_activity: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          session_token: string
          email_verified?: boolean
          verification_code?: string | null
          verification_expires_at?: string | null
          last_activity?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          session_token?: string
          email_verified?: boolean
          verification_code?: string | null
          verification_expires_at?: string | null
          last_activity?: string
          created_at?: string
        }
        Relationships: []
      }
      admin_config: {
        Row: {
          id: string
          shared_email: string
          shared_password_hash: string
          require_email_verification: boolean
          session_duration_hours: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          shared_email: string
          shared_password_hash: string
          require_email_verification?: boolean
          session_duration_hours?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          shared_email?: string
          shared_password_hash?: string
          require_email_verification?: boolean
          session_duration_hours?: number
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
    DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
  : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
  : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
  : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
  : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
  : never = never,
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
      property_status: ["lancement", "en_cours", "livré"],
    },
  },
} as const
