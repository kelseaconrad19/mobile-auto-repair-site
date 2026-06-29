export type QuoteStatus = "new" | "reviewing" | "needs_info" | "quoted" | "accepted" | "declined" | "archived";
export type TravelZone = "zone_1" | "zone_2" | "zone_3" | "unknown";
export type RunsDrives = "yes" | "no" | "sort_of";
export type YesNoUnsure = "yes" | "no" | "not_sure";

export type CustomerRow = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  consent_to_contact: boolean;
  created_at: string;
  updated_at: string;
};

export type VehicleRow = {
  id: string;
  customer_id: string;
  year: number;
  make: string;
  model: string;
  engine_size: string | null;
  vin: string | null;
  mileage: number | null;
  runs_drives: RunsDrives;
  created_at: string;
  updated_at: string;
};

export type QuoteRequestRow = {
  id: string;
  customer_id: string;
  vehicle_id: string;
  service_category_id: string | null;
  status: QuoteStatus;
  city: string;
  service_address: string | null;
  service_area_id: string | null;
  location_type: string;
  permission_to_work: YesNoUnsure;
  flat_safe_surface: YesNoUnsure;
  enough_space: YesNoUnsure | null;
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

export type QuoteMediaRow = {
  id: string;
  quote_request_id: string;
  storage_bucket: string;
  storage_path: string;
  file_name: string;
  file_type: string;
  file_size_bytes: number;
  created_at: string;
};
