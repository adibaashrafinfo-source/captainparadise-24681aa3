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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      agro_products: {
        Row: {
          age: string | null
          breed: string | null
          category: string
          created_at: string
          description: string | null
          health: string | null
          id: string
          image: string | null
          images: string[] | null
          name: string
          price: number
          sort_order: number
          status: string
          subcategory: string
          unique_code: string | null
          updated_at: string
          weight: string | null
        }
        ComputedFields: never
        Insert: {
          age?: string | null
          breed?: string | null
          category?: string
          created_at?: string
          description?: string | null
          health?: string | null
          id?: string
          image?: string | null
          images?: string[] | null
          name: string
          price: number
          sort_order?: number
          status?: string
          subcategory?: string
          unique_code?: string | null
          updated_at?: string
          weight?: string | null
        }
        Update: {
          age?: string | null
          breed?: string | null
          category?: string
          created_at?: string
          description?: string | null
          health?: string | null
          id?: string
          image?: string | null
          images?: string[] | null
          name?: string
          price?: number
          sort_order?: number
          status?: string
          subcategory?: string
          unique_code?: string | null
          updated_at?: string
          weight?: string | null
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author: string
          content: string | null
          created_at: string
          id: string
          image: string | null
          published: boolean
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string
          content?: string | null
          created_at?: string
          id?: string
          image?: string | null
          published?: boolean
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          author?: string
          content?: string | null
          created_at?: string
          id?: string
          image?: string | null
          published?: boolean
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      bookings: {
        Row: {
          check_in: string | null
          check_out: string | null
          created_at: string
          email: string | null
          guest_name: string
          guests: number
          id: string
          item_id: string | null
          item_name: string
          phone: string
          promo_code: string | null
          status: string
          total_price: number
          type: string
          unique_code: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          check_in?: string | null
          check_out?: string | null
          created_at?: string
          email?: string | null
          guest_name: string
          guests?: number
          id?: string
          item_id?: string | null
          item_name: string
          phone: string
          promo_code?: string | null
          status?: string
          total_price?: number
          type: string
          unique_code?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          check_in?: string | null
          check_out?: string | null
          created_at?: string
          email?: string | null
          guest_name?: string
          guests?: number
          id?: string
          item_id?: string | null
          item_name?: string
          phone?: string
          promo_code?: string | null
          status?: string
          total_price?: number
          type?: string
          unique_code?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      contact_inquiries: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          phone: string | null
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          phone?: string | null
          subject?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          phone?: string | null
          subject?: string | null
        }
        Relationships: []
      }
      investment_bookings: {
        Row: {
          created_at: string
          email: string | null
          id: string
          name: string
          note: string | null
          phone: string
          promo_code: string | null
          share_count: number
          status: string
          total_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          name: string
          note?: string | null
          phone: string
          promo_code?: string | null
          share_count?: number
          status?: string
          total_amount?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          note?: string | null
          phone?: string
          promo_code?: string | null
          share_count?: number
          status?: string
          total_amount?: number
          updated_at?: string
        }
        Relationships: []
      }
      job_applications: {
        Row: {
          cover_letter: string | null
          created_at: string
          cv_url: string | null
          email: string
          id: string
          job_id: string | null
          job_title: string
          name: string
          phone: string
        }
        ComputedFields: never
        Insert: {
          cover_letter?: string | null
          created_at?: string
          cv_url?: string | null
          email: string
          id?: string
          job_id?: string | null
          job_title: string
          name: string
          phone: string
        }
        Update: {
          cover_letter?: string | null
          created_at?: string
          cv_url?: string | null
          email?: string
          id?: string
          job_id?: string | null
          job_title?: string
          name?: string
          phone?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "job_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      job_listings: {
        Row: {
          created_at: string
          department: string
          description: string | null
          id: string
          requirements: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department?: string
          description?: string | null
          id?: string
          requirements?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          department?: string
          description?: string | null
          id?: string
          requirements?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      kingdom_attractions: {
        Row: {
          created_at: string
          description: string | null
          id: string
          image: string | null
          images: string[] | null
          name: string
          price: number
          sort_order: number
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          image?: string | null
          images?: string[] | null
          name: string
          price?: number
          sort_order?: number
          type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          image?: string | null
          images?: string[] | null
          name?: string
          price?: number
          sort_order?: number
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          created_at: string
          id: string
          order_id: string
          price: number
          product_id: string | null
          product_name: string
          quantity: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          price: number
          product_id?: string | null
          product_name: string
          quantity?: number
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          price?: number
          product_id?: string | null
          product_name?: string
          quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          address: string | null
          created_at: string
          customer_name: string
          delivery_option: string
          id: string
          payment_method: string
          phone: string
          status: string
          total_price: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          customer_name: string
          delivery_option?: string
          id?: string
          payment_method?: string
          phone: string
          status?: string
          total_price?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          address?: string | null
          created_at?: string
          customer_name?: string
          delivery_option?: string
          id?: string
          payment_method?: string
          phone?: string
          status?: string
          total_price?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      plots: {
        Row: {
          created_at: string
          description: string | null
          features: string[] | null
          id: string
          image: string | null
          location: string | null
          plot_number: string
          price_per_katha: number
          size_katha: number
          sort_order: number
          status: string
          total_price: number | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          features?: string[] | null
          id?: string
          image?: string | null
          location?: string | null
          plot_number: string
          price_per_katha?: number
          size_katha?: number
          sort_order?: number
          status?: string
          total_price?: never
          type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          features?: string[] | null
          id?: string
          image?: string | null
          location?: string | null
          plot_number?: string
          price_per_katha?: number
          size_katha?: number
          sort_order?: number
          status?: string
          total_price?: never
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      promo_codes: {
        Row: {
          active: boolean
          code: string
          created_at: string
          description: string | null
          discount_type: string
          discount_value: number
          expires_at: string | null
          id: string
          max_uses: number | null
          updated_at: string
          used_count: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          description?: string | null
          discount_type?: string
          discount_value?: number
          expires_at?: string | null
          id?: string
          max_uses?: number | null
          updated_at?: string
          used_count?: number
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          description?: string | null
          discount_type?: string
          discount_value?: number
          expires_at?: string | null
          id?: string
          max_uses?: number | null
          updated_at?: string
          used_count?: number
        }
        Relationships: []
      }
      property_units: {
        Row: {
          balconies: number
          beds: number
          created_at: string
          description: string | null
          dining: number
          floor_plan: string | null
          id: string
          kitchen: number
          living: number
          name: string
          parking: boolean
          price: number
          size: string
          sort_order: number
          toilets: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          balconies?: number
          beds?: number
          created_at?: string
          description?: string | null
          dining?: number
          floor_plan?: string | null
          id?: string
          kitchen?: number
          living?: number
          name: string
          parking?: boolean
          price?: number
          size?: string
          sort_order?: number
          toilets?: number
          updated_at?: string
        }
        Update: {
          balconies?: number
          beds?: number
          created_at?: string
          description?: string | null
          dining?: number
          floor_plan?: string | null
          id?: string
          kitchen?: number
          living?: number
          name?: string
          parking?: boolean
          price?: number
          size?: string
          sort_order?: number
          toilets?: number
          updated_at?: string
        }
        Relationships: []
      }
      qurbani_bookings: {
        Row: {
          address: string
          budget: string | null
          created_at: string
          id: string
          mobile: string
          name: string
          note: string | null
          price_per_share: number | null
          processing_option: string | null
          share_count: number | null
          status: string
          total_price: number | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          budget?: string | null
          created_at?: string
          id?: string
          mobile: string
          name: string
          note?: string | null
          price_per_share?: number | null
          processing_option?: string | null
          share_count?: number | null
          status?: string
          total_price?: number | null
          type: string
          updated_at?: string
        }
        Update: {
          address?: string
          budget?: string | null
          created_at?: string
          id?: string
          mobile?: string
          name?: string
          note?: string | null
          price_per_share?: number | null
          processing_option?: string | null
          share_count?: number | null
          status?: string
          total_price?: number | null
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      resort_packages: {
        Row: {
          created_at: string
          description: string | null
          duration: string | null
          id: string
          image: string | null
          includes: string[] | null
          max_guests: number
          name: string
          price: number
          sort_order: number
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          duration?: string | null
          id?: string
          image?: string | null
          includes?: string[] | null
          max_guests?: number
          name: string
          price: number
          sort_order?: number
          type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          duration?: string | null
          id?: string
          image?: string | null
          includes?: string[] | null
          max_guests?: number
          name?: string
          price?: number
          sort_order?: number
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const
