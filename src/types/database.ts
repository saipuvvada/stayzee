export type UserRole = "admin" | "staff" | "customer";

export type OrderStatus =
  | "new_enquiry"
  | "contacted"
  | "order_confirmed"
  | "details_required"
  | "development"
  | "preview_ready"
  | "awaiting_approval"
  | "final_payment_pending"
  | "ready_to_launch"
  | "launched"
  | "cancelled";

export type EnquiryStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "converted"
  | "lost";

export type PaymentType = "advance" | "final" | "partial" | "refund";
export type PaymentMethod = "upi" | "bank_transfer" | "cash" | "other";
export type PaymentSource = "manual" | "razorpay";

export interface Profile {
  id: string;
  full_name: string;
  role: UserRole;
  created_at: string;
}

export interface Template {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  preview_image: string;
  demo_url: string;
  price: number;
  is_active: boolean;
  is_featured: boolean;
  highlights: string[];
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Package {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  features: string[];
  delivery_days: number;
  is_popular: boolean;
  is_active: boolean;
  created_at: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  business_name: string;
  city: string;
  address: string;
  is_sample: boolean;
  created_at: string;
  updated_at: string;
}

export interface BusinessDetails {
  owner_name: string;
  contact_number: string;
  email: string;
  city: string;
  full_address: string;
  property_count: number;
  accommodation_type: "Boys" | "Girls" | "Co-ed" | string;
  preferred_domain?: string;
}

export interface PropertyFacilities {
  room_count: number;
  room_types: string[];
  pricing: string;
  amenities: string[];
  food_facilities: string;
  wifi: string;
  laundry: string;
  security: string;
  parking: string;
  housekeeping: string;
  property_description: string;
  uploaded_images?: string[];
}

export interface WebsiteRequirements {
  required_pages: string[];
  required_features: string[];
  custom_requirements: string;
  acquisition_source?: string;
}

export interface Order {
  id: string;
  order_number: string;
  customer_id: string;
  template_id: string | null;
  package_id: string | null;
  pg_name: string;
  business_details: BusinessDetails;
  facilities: PropertyFacilities;
  requirements: WebsiteRequirements;
  total_amount: number;
  advance_amount: number;
  balance_amount: number;
  status: OrderStatus;
  preview_url: string | null;
  estimated_delivery_date: string | null;
  is_sample: boolean;
  created_at: string;
  updated_at: string;
  customer?: Customer | null;
  template?: Template | null;
  package?: Package | null;
}

export interface Enquiry {
  id: string;
  enquiry_code: string;
  customer_id: string;
  template_id: string | null;
  package_id: string | null;
  pg_name: string;
  city: string;
  message: string;
  source: string;
  status: EnquiryStatus;
  follow_up_date: string | null;
  notes: string;
  converted_order_id: string | null;
  is_sample: boolean;
  created_at: string;
  updated_at: string;
  customer?: Customer | null;
  template?: Template | null;
  package?: Package | null;
}

export interface Payment {
  id: string;
  order_id: string;
  amount: number;
  payment_type: PaymentType;
  payment_method: PaymentMethod;
  payment_source: PaymentSource;
  gateway_order_id: string | null;
  gateway_payment_id: string | null;
  transaction_reference: string;
  payment_date: string;
  notes: string;
  recorded_by: string | null;
  is_verified_by_gateway: boolean;
  is_sample: boolean;
  created_at: string;
  recorder?: Pick<Profile, "id" | "full_name"> | null;
}

export interface OrderNote {
  id: string;
  order_id: string;
  note: string;
  is_customer_visible: boolean;
  created_by: string | null;
  created_at: string;
  author?: Pick<Profile, "id" | "full_name"> | null;
}

export interface OrderStatusHistory {
  id: string;
  order_id: string;
  previous_status: OrderStatus | null;
  new_status: OrderStatus;
  changed_by: string | null;
  created_at: string;
  changer?: Pick<Profile, "id" | "full_name"> | null;
}
