import { EnquiryStatus, OrderStatus, PaymentMethod, PaymentType } from "@/types/database";

export const ORDER_STATUS_META: Record<
  OrderStatus,
  { label: string; shortLabel: string; color: string; bg: string; dot: string }
> = {
  new_enquiry: {
    label: "New Enquiry",
    shortLabel: "New Enquiry",
    color: "text-sky-700",
    bg: "bg-sky-50 border-sky-200",
    dot: "bg-sky-500",
  },
  contacted: {
    label: "Contacted",
    shortLabel: "Contacted",
    color: "text-blue-700",
    bg: "bg-blue-50 border-blue-200",
    dot: "bg-blue-500",
  },
  order_confirmed: {
    label: "Order Confirmed",
    shortLabel: "Confirmed",
    color: "text-indigo-700",
    bg: "bg-indigo-50 border-indigo-200",
    dot: "bg-indigo-500",
  },
  details_required: {
    label: "Details Required",
    shortLabel: "Details Req.",
    color: "text-amber-700",
    bg: "bg-amber-50 border-amber-200",
    dot: "bg-amber-500",
  },
  development: {
    label: "Development",
    shortLabel: "Development",
    color: "text-violet-700",
    bg: "bg-violet-50 border-violet-200",
    dot: "bg-violet-500",
  },
  preview_ready: {
    label: "Preview Ready",
    shortLabel: "Preview Ready",
    color: "text-fuchsia-700",
    bg: "bg-fuchsia-50 border-fuchsia-200",
    dot: "bg-fuchsia-500",
  },
  awaiting_approval: {
    label: "Awaiting Customer Approval",
    shortLabel: "Awaiting Approval",
    color: "text-orange-700",
    bg: "bg-orange-50 border-orange-200",
    dot: "bg-orange-500",
  },
  final_payment_pending: {
    label: "Final Payment Pending",
    shortLabel: "Final Pay Pending",
    color: "text-yellow-700",
    bg: "bg-yellow-50 border-yellow-200",
    dot: "bg-yellow-500",
  },
  ready_to_launch: {
    label: "Ready to Launch",
    shortLabel: "Ready to Launch",
    color: "text-teal-700",
    bg: "bg-teal-50 border-teal-200",
    dot: "bg-teal-500",
  },
  launched: {
    label: "Launched",
    shortLabel: "Launched",
    color: "text-emerald-700",
    bg: "bg-emerald-50 border-emerald-200",
    dot: "bg-emerald-500",
  },
  cancelled: {
    label: "Cancelled",
    shortLabel: "Cancelled",
    color: "text-rose-700",
    bg: "bg-rose-50 border-rose-200",
    dot: "bg-rose-500",
  },
};

export const ORDER_STATUS_LIST: OrderStatus[] = [
  "new_enquiry",
  "contacted",
  "order_confirmed",
  "details_required",
  "development",
  "preview_ready",
  "awaiting_approval",
  "final_payment_pending",
  "ready_to_launch",
  "launched",
  "cancelled",
];

export const ENQUIRY_STATUS_META: Record<
  EnquiryStatus,
  { label: string; color: string; bg: string }
> = {
  new: { label: "New", color: "text-sky-700", bg: "bg-sky-50 border-sky-200" },
  contacted: { label: "Contacted", color: "text-blue-700", bg: "bg-blue-50 border-blue-200" },
  qualified: { label: "Qualified", color: "text-indigo-700", bg: "bg-indigo-50 border-indigo-200" },
  converted: { label: "Converted", color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-200" },
  lost: { label: "Lost", color: "text-rose-700", bg: "bg-rose-50 border-rose-200" },
};

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  upi: "UPI",
  bank_transfer: "Bank Transfer (NEFT / IMPS / RTGS)",
  cash: "Cash",
  other: "Other",
};

export const PAYMENT_TYPE_LABELS: Record<PaymentType, string> = {
  advance: "Advance Payment",
  final: "Final Payment",
  partial: "Partial Payment",
  refund: "Refund / Adjustment",
};

export const REQUIRED_PAGE_OPTIONS = [
  "Home Page",
  "Rooms & Tariff",
  "Amenities & Facilities",
  "Food & Mess Menu",
  "Photo Gallery",
  "Location & Nearby Places",
  "House Rules & FAQ",
  "Contact & Visit Booking",
];

export const REQUIRED_FEATURE_OPTIONS = [
  "Direct WhatsApp Booking",
  "Room Availability Matrix",
  "Interactive Meal Menu",
  "Google Maps Integration",
  "Tenant Visit Request Form",
  "Google Reviews Showcase",
  "Multi-Branch Switcher",
  "Virtual Tour Embed",
];

export const ROOM_TYPE_OPTIONS = [
  "Single Occupancy",
  "Double Sharing",
  "Triple Sharing",
  "Four Sharing",
  "Private Studio",
];

export const AMENITY_OPTIONS = [
  "24/7 Power Backup",
  "CCTV Surveillance",
  "Biometric Access",
  "RO Drinking Water",
  "Refrigerator on Floor",
  "Study Room / Lounge",
  "Gym / Fitness Zone",
  "Lift / Elevator",
  "Hot Water Geyser",
  "AC Rooms Available",
];

export const TEMPLATE_CATEGORIES = [
  "All",
  "Co-ed / Coliving",
  "Girls PG",
  "Boys PG",
  "Luxury Studio",
  "Student Campus",
  "Budget PG",
];

export const ACQUISITION_SOURCES = [
  "Direct Website",
  "Google Search",
  "Instagram",
  "WhatsApp Referral",
  "Google Ads",
  "Partner Referral",
];
