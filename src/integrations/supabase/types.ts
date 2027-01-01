export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17";
  };
  public: {
    Tables: {
      bookings: {
        Row: {
          booking_date: string;
          created_at: string;
          customer_email: string;
          customer_name: string;
          customer_phone: string;
          id: string;
          location: string;
          notes: string | null;
          property_type: string | null;
          reference: string;
          service: string;
          status: string;
          time_slot: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          booking_date: string;
          created_at?: string;
          customer_email: string;
          customer_name: string;
          customer_phone: string;
          id?: string;
          location: string;
          notes?: string | null;
          property_type?: string | null;
          reference?: string;
          service: string;
          status?: string;
          time_slot: string;
          updated_at?: string;
        };
        Update: {
          booking_date?: string;
          created_at?: string;
          customer_email?: string;
          customer_name?: string;
          customer_phone?: string;
          id?: string;
          location?: string;
          notes?: string | null;
          property_type?: string | null;
          reference?: string;
          service?: string;
          status?: string;
          time_slot?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      order_items: {
        Row: {
          created_at: string;
          id: string;
          order_id: string;
          pack_size: string | null;
          product_id: string | null;
          product_name: string;
          quantity: number;
          unit_price_kes: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          order_id: string;
          pack_size?: string | null;
          product_id?: string | null;
          product_name: string;
          quantity: number;
          unit_price_kes: number;
        };
        Update: {
          created_at?: string;
          id?: string;
          order_id?: string;
          pack_size?: string | null;
          product_id?: string | null;
          product_name?: string;
          quantity?: number;
          unit_price_kes?: number;
        };
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "order_items_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
      orders: {
        Row: {
          created_at: string;
          customer_email: string;
          customer_name: string;
          customer_phone: string;
          delivery_location: string;
          id: string;
          notes: string | null;
          payment_method: string;
          payment_reference: string | null;
          payment_status: string;
          reference: string;
          status: string;
          total_kes: number;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          customer_email: string;
          customer_name: string;
          customer_phone: string;
          delivery_location: string;
          id?: string;
          notes?: string | null;
          payment_method?: string;
          payment_reference?: string | null;
          payment_status?: string;
          reference?: string;
          status?: string;
          total_kes?: number;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          customer_email?: string;
          customer_name?: string;
          customer_phone?: string;
          delivery_location?: string;
          id?: string;
          notes?: string | null;
          payment_method?: string;
          payment_reference?: string | null;
          payment_status?: string;
          reference?: string;
          status?: string;
          total_kes?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      products: {
        Row: {
          areas: string[];
          created_at: string;
          description: string;
          id: string;
          image_key: string;
          image_url: string | null;
          is_active: boolean;
          name: string;
          pack_size: string;
          price_confirmed: boolean;
          price_kes: number;
          slug: string;
          sort_order: number;
          summary: string;
          updated_at: string;
          uses: string[];
        };
        ComputedFields: never;
        Insert: {
          areas?: string[];
          created_at?: string;
          description: string;
          id?: string;
          image_key?: string;
          image_url?: string | null;
          is_active?: boolean;
          name: string;
          pack_size: string;
          price_confirmed?: boolean;
          price_kes: number;
          slug: string;
          sort_order?: number;
          summary: string;
          updated_at?: string;
          uses?: string[];
        };
        Update: {
          areas?: string[];
          created_at?: string;
          description?: string;
          id?: string;
          image_key?: string;
          image_url?: string | null;
          is_active?: boolean;
          name?: string;
          pack_size?: string;
          price_confirmed?: boolean;
          price_kes?: number;
          slug?: string;
          sort_order?: number;
          summary?: string;
          updated_at?: string;
          uses?: string[];
        };
        Relationships: [];
      };
      service_requests: {
        Row: {
          contact_method: string;
          created_at: string;
          details: string;
          email: string | null;
          id: string;
          location: string;
          name: string;
          phone: string;
          preferred_date: string | null;
          reference: string;
          service_slug: string;
          service_title: string;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          contact_method: string;
          created_at?: string;
          details: string;
          email?: string | null;
          id?: string;
          location: string;
          name: string;
          phone: string;
          preferred_date?: string | null;
          reference?: string;
          service_slug: string;
          service_title: string;
          status?: string;
        };
        Update: {
          contact_method?: string;
          created_at?: string;
          details?: string;
          email?: string | null;
          id?: string;
          location?: string;
          name?: string;
          phone?: string;
          preferred_date?: string | null;
          reference?: string;
          service_slug?: string;
          service_title?: string;
          status?: string;
        };
        Relationships: [];
      };
      site_content: {
        Row: {
          key: string;
          kind: string;
          updated_at: string;
          updated_by: string | null;
          value: Json;
        };
        ComputedFields: never;
        Insert: {
          key: string;
          kind: string;
          updated_at?: string;
          updated_by?: string | null;
          value: Json;
        };
        Update: {
          key?: string;
          kind?: string;
          updated_at?: string;
          updated_by?: string | null;
          value?: Json;
        };
        Relationships: [];
      };
      user_roles: {
        Row: {
          created_at: string;
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      place_order: {
        Args: {
          p_name: string;
          p_phone: string;
          p_email: string;
          p_location: string;
          p_notes: string;
          p_items: Json;
        };
        Returns: { reference: string; total_kes: number }[];
      };
      track_enquiry: {
        Args: { p_reference: string; p_phone: string };
        Returns: {
          kind: string;
          title: string;
          status: string;
          day: string | null;
          slot: string | null;
          created_at: string;
        }[];
      };
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
    };
    Enums: {
      app_role: "admin" | "staff" | "user";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "staff", "user"],
    },
  },
} as const;
