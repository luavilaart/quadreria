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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      artist_mediums: {
        Row: {
          artist_id: string
          is_main: boolean
          medium_id: string
        }
        Insert: {
          artist_id: string
          is_main?: boolean
          medium_id: string
        }
        Update: {
          artist_id?: string
          is_main?: boolean
          medium_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "artist_mediums_artist_id_fkey"
            columns: ["artist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "artist_mediums_medium_id_fkey"
            columns: ["medium_id"]
            isOneToOne: false
            referencedRelation: "taxonomy"
            referencedColumns: ["id"]
          },
        ]
      }
      artist_plans: {
        Row: {
          artist: string
          plan: string
          updated_at: string
        }
        Insert: {
          artist: string
          plan?: string
          updated_at?: string
        }
        Update: {
          artist?: string
          plan?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "artist_plans_artist_fkey"
            columns: ["artist"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      artist_shipping_zones: {
        Row: {
          artist: string
          currency: string
          rate: number | null
          ships: boolean
          zone: string
        }
        Insert: {
          artist: string
          currency?: string
          rate?: number | null
          ships?: boolean
          zone: string
        }
        Update: {
          artist?: string
          currency?: string
          rate?: number | null
          ships?: boolean
          zone?: string
        }
        Relationships: [
          {
            foreignKeyName: "artist_shipping_zones_artist_fkey"
            columns: ["artist"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      artist_specialties: {
        Row: {
          artist_id: string
          specialty_id: string
        }
        Insert: {
          artist_id: string
          specialty_id: string
        }
        Update: {
          artist_id?: string
          specialty_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "artist_specialties_artist_id_fkey"
            columns: ["artist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "artist_specialties_specialty_id_fkey"
            columns: ["specialty_id"]
            isOneToOne: false
            referencedRelation: "taxonomy"
            referencedColumns: ["id"]
          },
        ]
      }
      certificates: {
        Row: {
          artist_id: string
          certificate_code: string
          collector_name: string | null
          edition_number: number | null
          edition_size: number | null
          fields: Json
          id: string
          issued_at: string
          language: string
          piece_id: string
          replaced_by: string | null
          revoked_at: string | null
          sample: boolean
          signature_url: string | null
          status: string
          template: string
        }
        Insert: {
          artist_id: string
          certificate_code: string
          collector_name?: string | null
          edition_number?: number | null
          edition_size?: number | null
          fields?: Json
          id?: string
          issued_at?: string
          language?: string
          piece_id: string
          replaced_by?: string | null
          revoked_at?: string | null
          sample?: boolean
          signature_url?: string | null
          status?: string
          template?: string
        }
        Update: {
          artist_id?: string
          certificate_code?: string
          collector_name?: string | null
          edition_number?: number | null
          edition_size?: number | null
          fields?: Json
          id?: string
          issued_at?: string
          language?: string
          piece_id?: string
          replaced_by?: string | null
          revoked_at?: string | null
          sample?: boolean
          signature_url?: string | null
          status?: string
          template?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificates_artist_id_fkey"
            columns: ["artist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificates_piece_id_fkey"
            columns: ["piece_id"]
            isOneToOne: false
            referencedRelation: "pieces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificates_replaced_by_fkey"
            columns: ["replaced_by"]
            isOneToOne: false
            referencedRelation: "certificates"
            referencedColumns: ["id"]
          },
        ]
      }
      event_views: {
        Row: {
          event: string
          id: string
          viewed_on: string
          visitor: string
        }
        Insert: {
          event: string
          id?: string
          viewed_on?: string
          visitor: string
        }
        Update: {
          event?: string
          id?: string
          viewed_on?: string
          visitor?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_views_event_fkey"
            columns: ["event"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          address: string
          artist: string
          blurb: string
          bring: string[]
          capacity: number
          category: string
          city: string
          cover_image: string | null
          date: string
          end_date: string | null
          end_time: string
          id: string
          invite_theme: Json
          online_link: string
          price: number
          sample: boolean
          start_time: string
          status: string
          timezone: string
          title: string
          tone: string
          type: string
          updated_at: string
          venue_name: string
          visibility: string
        }
        Insert: {
          address?: string
          artist: string
          blurb?: string
          bring?: string[]
          capacity?: number
          category?: string
          city?: string
          cover_image?: string | null
          date: string
          end_date?: string | null
          end_time?: string
          id?: string
          invite_theme?: Json
          online_link?: string
          price?: number
          sample?: boolean
          start_time?: string
          status?: string
          timezone?: string
          title: string
          tone?: string
          type?: string
          updated_at?: string
          venue_name?: string
          visibility?: string
        }
        Update: {
          address?: string
          artist?: string
          blurb?: string
          bring?: string[]
          capacity?: number
          category?: string
          city?: string
          cover_image?: string | null
          date?: string
          end_date?: string | null
          end_time?: string
          id?: string
          invite_theme?: Json
          online_link?: string
          price?: number
          sample?: boolean
          start_time?: string
          status?: string
          timezone?: string
          title?: string
          tone?: string
          type?: string
          updated_at?: string
          venue_name?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "events_artist_fkey"
            columns: ["artist"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      favorites: {
        Row: {
          collector: string
          created_at: string
          piece: string
        }
        Insert: {
          collector: string
          created_at?: string
          piece: string
        }
        Update: {
          collector?: string
          created_at?: string
          piece?: string
        }
        Relationships: []
      }
      follows: {
        Row: {
          artist: string
          collector: string
          created_at: string
        }
        Insert: {
          artist: string
          collector: string
          created_at?: string
        }
        Update: {
          artist?: string
          collector?: string
          created_at?: string
        }
        Relationships: []
      }
      media_settings: {
        Row: {
          audio_max_bytes: number
          audio_max_seconds: number
          id: string
          video_max_bytes: number
          video_max_seconds: number
        }
        Insert: {
          audio_max_bytes?: number
          audio_max_seconds?: number
          id?: string
          video_max_bytes?: number
          video_max_seconds?: number
        }
        Update: {
          audio_max_bytes?: number
          audio_max_seconds?: number
          id?: string
          video_max_bytes?: number
          video_max_seconds?: number
        }
        Relationships: []
      }
      newsletter_signups: {
        Row: {
          consented_at: string | null
          created_at: string
          marketing_opt_in: boolean
          source: string
          user_id: string
        }
        Insert: {
          consented_at?: string | null
          created_at?: string
          marketing_opt_in?: boolean
          source: string
          user_id: string
        }
        Update: {
          consented_at?: string | null
          created_at?: string
          marketing_opt_in?: boolean
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      piece_specialties: {
        Row: {
          piece_id: string
          specialty_id: string
        }
        Insert: {
          piece_id: string
          specialty_id: string
        }
        Update: {
          piece_id?: string
          specialty_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "piece_specialties_piece_id_fkey"
            columns: ["piece_id"]
            isOneToOne: false
            referencedRelation: "pieces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "piece_specialties_specialty_id_fkey"
            columns: ["specialty_id"]
            isOneToOne: false
            referencedRelation: "taxonomy"
            referencedColumns: ["id"]
          },
        ]
      }
      pieces: {
        Row: {
          artist: string
          certificate: boolean
          city: string
          collection: string
          compare_at_price: number | null
          condition: string
          created_at: string
          currency: string
          depth_cm: number | null
          description: string
          edition_size: number | null
          format_id: string
          framed: boolean | null
          height_cm: number | null
          id: string
          images: string[]
          medium: string
          medium_id: string | null
          price: number
          quantity: number | null
          ratio: number
          ready_to_hang: boolean | null
          sample: boolean
          shape: number
          ships_from: string
          signed_where: string
          size: string
          sku: string
          sort_order: number
          status: string
          tags: string[]
          title: string
          tone: string
          updated_at: string
          weight_kg: number | null
          width_cm: number | null
          year: number | null
        }
        Insert: {
          artist: string
          certificate?: boolean
          city?: string
          collection?: string
          compare_at_price?: number | null
          condition?: string
          created_at?: string
          currency?: string
          depth_cm?: number | null
          description?: string
          edition_size?: number | null
          format_id?: string
          framed?: boolean | null
          height_cm?: number | null
          id?: string
          images?: string[]
          medium?: string
          medium_id?: string | null
          price?: number
          quantity?: number | null
          ratio?: number
          ready_to_hang?: boolean | null
          sample?: boolean
          shape?: number
          ships_from?: string
          signed_where?: string
          size?: string
          sku?: string
          sort_order?: number
          status?: string
          tags?: string[]
          title: string
          tone?: string
          updated_at?: string
          weight_kg?: number | null
          width_cm?: number | null
          year?: number | null
        }
        Update: {
          artist?: string
          certificate?: boolean
          city?: string
          collection?: string
          compare_at_price?: number | null
          condition?: string
          created_at?: string
          currency?: string
          depth_cm?: number | null
          description?: string
          edition_size?: number | null
          format_id?: string
          framed?: boolean | null
          height_cm?: number | null
          id?: string
          images?: string[]
          medium?: string
          medium_id?: string | null
          price?: number
          quantity?: number | null
          ratio?: number
          ready_to_hang?: boolean | null
          sample?: boolean
          shape?: number
          ships_from?: string
          signed_where?: string
          size?: string
          sku?: string
          sort_order?: number
          status?: string
          tags?: string[]
          title?: string
          tone?: string
          updated_at?: string
          weight_kg?: number | null
          width_cm?: number | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "pieces_artist_fkey"
            columns: ["artist"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pieces_medium_id_fkey"
            columns: ["medium_id"]
            isOneToOne: false
            referencedRelation: "taxonomy"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          city: string
          created_at: string
          default_coa_template: string
          display_name: string
          handle: string | null
          id: string
          interest_medium_ids: string[]
          mediums: string[]
          photo: string | null
          sample: boolean
          signature_path: string | null
          stamp_url: string | null
          user_id: string | null
        }
        Insert: {
          city?: string
          created_at?: string
          default_coa_template?: string
          display_name?: string
          handle?: string | null
          id?: string
          interest_medium_ids?: string[]
          mediums?: string[]
          photo?: string | null
          sample?: boolean
          signature_path?: string | null
          stamp_url?: string | null
          user_id?: string | null
        }
        Update: {
          city?: string
          created_at?: string
          default_coa_template?: string
          display_name?: string
          handle?: string | null
          id?: string
          interest_medium_ids?: string[]
          mediums?: string[]
          photo?: string | null
          sample?: boolean
          signature_path?: string | null
          stamp_url?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      room_media: {
        Row: {
          artist: string
          cover_image: string | null
          created_at: string
          duration_s: number | null
          id: string
          kind: string
          provider: string
          size_bytes: number | null
          sort_order: number
          storage_path: string | null
          title: string
          url: string
        }
        Insert: {
          artist: string
          cover_image?: string | null
          created_at?: string
          duration_s?: number | null
          id?: string
          kind: string
          provider: string
          size_bytes?: number | null
          sort_order?: number
          storage_path?: string | null
          title: string
          url: string
        }
        Update: {
          artist?: string
          cover_image?: string | null
          created_at?: string
          duration_s?: number | null
          id?: string
          kind?: string
          provider?: string
          size_bytes?: number | null
          sort_order?: number
          storage_path?: string | null
          title?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "room_media_artist_fkey"
            columns: ["artist"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      room_messages: {
        Row: {
          artist_id: string
          body: string
          created_at: string
          id: string
          piece_id: string | null
          read_at: string | null
          sender_email: string
          sender_ip: string | null
          sender_name: string
          sender_user_id: string | null
        }
        Insert: {
          artist_id: string
          body: string
          created_at?: string
          id?: string
          piece_id?: string | null
          read_at?: string | null
          sender_email: string
          sender_ip?: string | null
          sender_name: string
          sender_user_id?: string | null
        }
        Update: {
          artist_id?: string
          body?: string
          created_at?: string
          id?: string
          piece_id?: string | null
          read_at?: string | null
          sender_email?: string
          sender_ip?: string | null
          sender_name?: string
          sender_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "room_messages_artist_id_fkey"
            columns: ["artist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "room_messages_piece_id_fkey"
            columns: ["piece_id"]
            isOneToOne: false
            referencedRelation: "pieces"
            referencedColumns: ["id"]
          },
        ]
      }
      rooms: {
        Row: {
          bio: string
          faq: Json
          handle: string
          id: string
          links: Json
          loves: string[]
          published: boolean
          room_color: string
          section_order: string[]
          tagline: string
          visible_sections: string[]
          wants: string[]
        }
        Insert: {
          bio?: string
          faq?: Json
          handle: string
          id: string
          links?: Json
          loves?: string[]
          published?: boolean
          room_color?: string
          section_order?: string[]
          tagline?: string
          visible_sections?: string[]
          wants?: string[]
        }
        Update: {
          bio?: string
          faq?: Json
          handle?: string
          id?: string
          links?: Json
          loves?: string[]
          published?: boolean
          room_color?: string
          section_order?: string[]
          tagline?: string
          visible_sections?: string[]
          wants?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "rooms_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          artist: string
          description: string
          id: string
          image: string | null
          price: number
          price_type: string
          published: boolean
          sample: boolean
          service_type_id: string | null
          title: string
        }
        Insert: {
          artist: string
          description?: string
          id?: string
          image?: string | null
          price?: number
          price_type?: string
          published?: boolean
          sample?: boolean
          service_type_id?: string | null
          title: string
        }
        Update: {
          artist?: string
          description?: string
          id?: string
          image?: string | null
          price?: number
          price_type?: string
          published?: boolean
          sample?: boolean
          service_type_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "services_artist_fkey"
            columns: ["artist"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "services_service_type_id_fkey"
            columns: ["service_type_id"]
            isOneToOne: false
            referencedRelation: "taxonomy"
            referencedColumns: ["id"]
          },
        ]
      }
      taxonomy: {
        Row: {
          id: string
          kind: string
          label_en: string
          label_es: string
          parent_id: string | null
          slug: string
          sort_order: number
          status: string
        }
        Insert: {
          id: string
          kind: string
          label_en: string
          label_es: string
          parent_id?: string | null
          slug: string
          sort_order?: number
          status?: string
        }
        Update: {
          id?: string
          kind?: string
          label_en?: string
          label_es?: string
          parent_id?: string | null
          slug?: string
          sort_order?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "taxonomy_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "taxonomy"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          collector: string
          created_at: string
          event: string
          id: string
          status: string
        }
        Insert: {
          collector: string
          created_at?: string
          event: string
          id?: string
          status?: string
        }
        Update: {
          collector?: string
          created_at?: string
          event?: string
          id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "tickets_collector_fkey"
            columns: ["collector"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_event_fkey"
            columns: ["event"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      visitor_newsletter_signups: {
        Row: {
          created_at: string
          email: string
          id: string
          language: string
          source: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          language?: string
          source?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          language?: string
          source?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      artist_plan: { Args: { artist_id: string }; Returns: string }
      check_in_ticket: { Args: { ticket_id: string }; Returns: undefined }
      complete_registration: { Args: { payload: Json }; Returns: undefined }
      event_spots: { Args: { event_id: string }; Returns: number }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      my_artist_social_counts: { Args: never; Returns: Json }
      my_event_stats: {
        Args: { event_id: string }
        Returns: {
          cancelled: number
          capacity: number
          checked_in: number
          reserved: number
          unique_visitors: number
          views: number
          waitlist: number
        }[]
      }
      owns_ticket_event: { Args: { event_id: string }; Returns: boolean }
      public_piece_favorite_counts: {
        Args: never
        Returns: {
          favorite_count: number
          piece_id: string
        }[]
      }
      record_event_view: {
        Args: { event_id: string; visitor: string }
        Returns: undefined
      }
      reissue_certificate: {
        Args: {
          p_collector_name: string
          p_edition_number: number
          p_edition_size: number
          p_fields: Json
          p_language: string
          p_new_code: string
          p_old_id: string
          p_signature_url: string
          p_template: string
        }
        Returns: {
          artist_id: string
          certificate_code: string
          collector_name: string | null
          edition_number: number | null
          edition_size: number | null
          fields: Json
          id: string
          issued_at: string
          language: string
          piece_id: string
          replaced_by: string | null
          revoked_at: string | null
          sample: boolean
          signature_url: string | null
          status: string
          template: string
        }
        SetofOptions: {
          from: "*"
          to: "certificates"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      reserve_ticket: {
        Args: { event_id: string }
        Returns: {
          collector: string
          created_at: string
          event: string
          id: string
          status: string
        }
        SetofOptions: {
          from: "*"
          to: "tickets"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      save_artist_taxonomy: {
        Args: { main_id: string; medium_ids: string[]; specialty_ids: string[] }
        Returns: undefined
      }
      save_piece_specialties: {
        Args: { specialty_ids: string[]; target_piece: string }
        Returns: undefined
      }
      verify_certificate: {
        Args: { p_code: string }
        Returns: {
          artist_handle: string
          artist_name: string
          certificate_code: string
          dimensions: string
          edition_number: number
          edition_size: number
          format: string
          issued_at: string
          materials: string
          medium: string
          piece_id: string
          piece_image: string
          piece_title: string
          piece_year: number
          place: string
          replaced_by_code: string
          revoked_at: string
          room_color: string
          sample: boolean
          specialty: string
          status: string
        }[]
      }
    }
    Enums: {
      app_role: "artist" | "collector" | "admin"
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
      app_role: ["artist", "collector", "admin"],
    },
  },
} as const
