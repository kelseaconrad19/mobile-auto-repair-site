export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      admin_profiles: {
        Row: { id: string; display_name: string | null; role: "owner" | "admin"; created_at: string };
        Insert: { id: string; display_name?: string | null; role?: "owner" | "admin"; created_at?: string };
        Update: { display_name?: string | null; role?: "owner" | "admin" };
      };
      customers: {
        Row: { id: string; name: string; phone: string; email: string | null; consent_to_contact: boolean; created_at: string; updated_at: string };
        Insert: { id?: string; name: string; phone: string; email?: string | null; consent_to_contact: boolean; created_at?: string; updated_at?: string };
        Update: Partial<Database["public"]["Tables"]["customers"]["Insert"]>;
      };
      vehicles: {
        Row: { id: string; customer_id: string; year: number; make: string; model: string; engine_size: string | null; vin: string | null; mileage: number | null; runs_drives: "yes" | "no" | "sort_of"; created_at: string; updated_at: string };
        Insert: { id?: string; customer_id: string; year: number; make: string; model: string; engine_size?: string | null; vin?: string | null; mileage?: number | null; runs_drives: "yes" | "no" | "sort_of"; created_at?: string; updated_at?: string };
        Update: Partial<Database["public"]["Tables"]["vehicles"]["Insert"]>;
      };
      service_categories: {
        Row: { id: string; slug: string; name: string; phase1_enabled: boolean; scope_tier: "advertise" | "case_by_case" | "future" | "out_of_scope"; starting_price_cents: number | null; pricing_note: string | null; requires_alignment_ack: boolean; created_at: string };
        Insert: { id?: string; slug: string; name: string; phase1_enabled?: boolean; scope_tier: "advertise" | "case_by_case" | "future" | "out_of_scope"; starting_price_cents?: number | null; pricing_note?: string | null; requires_alignment_ack?: boolean; created_at?: string };
        Update: Partial<Database["public"]["Tables"]["service_categories"]["Insert"]>;
      };
      service_areas: {
        Row: { id: string; city: string; zone: "zone_1" | "zone_2" | "zone_3" | "unknown"; travel_fee_cents: number; minimum_job_total_cents: number; active: boolean };
        Insert: { id?: string; city: string; zone: "zone_1" | "zone_2" | "zone_3" | "unknown"; travel_fee_cents?: number; minimum_job_total_cents?: number; active?: boolean };
        Update: Partial<Database["public"]["Tables"]["service_areas"]["Insert"]>;
      };
      quote_requests: {
        Row: {
          id: string;
          customer_id: string;
          vehicle_id: string;
          service_category_id: string | null;
          status: "new" | "reviewing" | "needs_info" | "quoted" | "accepted" | "declined" | "archived";
          city: string;
          service_address: string | null;
          service_area_id: string | null;
          location_type: string;
          permission_to_work: "yes" | "no" | "not_sure";
          flat_safe_surface: "yes" | "no" | "not_sure";
          enough_space: "yes" | "no" | "not_sure" | null;
          parts_already_purchased: boolean;
          customer_parts_details: string | null;
          symptoms: string | null;
          warning_lights: string[];
          urgency: "normal" | "soon" | "same_day_if_possible";
          preferred_windows: string | null;
          quote_acknowledged: boolean;
          not_booking_acknowledged: boolean;
          alignment_acknowledged: boolean;
          risk_flags: string[];
          admin_summary: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["quote_requests"]["Row"]> & {
          customer_id: string;
          vehicle_id: string;
          city: string;
          location_type: string;
          permission_to_work: "yes" | "no" | "not_sure";
          flat_safe_surface: "yes" | "no" | "not_sure";
          parts_already_purchased: boolean;
          quote_acknowledged: boolean;
          not_booking_acknowledged: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["quote_requests"]["Insert"]>;
      };
      quote_media: {
        Row: { id: string; quote_request_id: string; storage_bucket: string; storage_path: string; file_name: string; file_type: string; file_size_bytes: number; created_at: string };
        Insert: { id?: string; quote_request_id: string; storage_bucket: string; storage_path: string; file_name: string; file_type: string; file_size_bytes: number; created_at?: string };
        Update: Partial<Database["public"]["Tables"]["quote_media"]["Insert"]>;
      };
      internal_notes: {
        Row: { id: string; quote_request_id: string; admin_user_id: string | null; note: string; created_at: string };
        Insert: { id?: string; quote_request_id: string; admin_user_id?: string | null; note: string; created_at?: string };
        Update: Partial<Database["public"]["Tables"]["internal_notes"]["Insert"]>;
      };
      manual_quotes: {
        Row: { id: string; quote_request_id: string; labor_cents: number | null; parts_cents: number | null; travel_fee_cents: number | null; shop_fee_cents: number | null; disposal_fee_cents: number | null; tax_cents: number | null; total_cents: number | null; customer_message: string | null; internal_breakdown: Json | null; created_by: string | null; created_at: string };
        Insert: { id?: string; quote_request_id: string; labor_cents?: number | null; parts_cents?: number | null; travel_fee_cents?: number | null; shop_fee_cents?: number | null; disposal_fee_cents?: number | null; tax_cents?: number | null; total_cents?: number | null; customer_message?: string | null; internal_breakdown?: Json | null; created_by?: string | null; created_at?: string };
        Update: Partial<Database["public"]["Tables"]["manual_quotes"]["Insert"]>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
