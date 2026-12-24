
export interface BookingSummary {
  id: string;
  studentName: string;
  instructor: string;
  date: string;
  time: string;
  status: "confirmed" | "cancelled" | "completed";
}

export interface Booking extends BookingSummary {
  pickupLocation: string;
  lessonNotes: string;
}

export interface BookingFilters {
  search: string;
  status: "confirmed" | "cancelled" | "completed" | "all";
}
