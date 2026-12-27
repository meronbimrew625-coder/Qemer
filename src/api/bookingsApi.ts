
import type {
  Booking,
  BookingFilters,
  BookingSummary,
} from "../types/bookings";

import { initialBookings } from "./booking";

const STORAGE_KEY = "driving school bookings";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getStoredBookings(): Booking[] {
  const savedBookings = localStorage.getItem(STORAGE_KEY);

  if (savedBookings === null) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialBookings)
    );

    return initialBookings;
  }

  return JSON.parse(savedBookings) as Booking[];
}

export async function getBookings(
  filters: BookingFilters
): Promise<BookingSummary[]> {
  await delay(500);

  const allBookings = getStoredBookings();

  const searchText = filters.search.trim().toLowerCase();

  const searchedBookings =
    searchText === ""
      ? allBookings
      : allBookings.filter(
          (booking) =>
            booking.studentName.toLowerCase().includes(searchText) ||
            booking.id.toLowerCase().includes(searchText)
        );

  const filteredBookings =
    filters.status === "all"
      ? searchedBookings
      : searchedBookings.filter(
          (booking) => booking.status === filters.status
        );

  return filteredBookings;
}

export async function getBookingById(
  id: string
): Promise<Booking> {
  await delay(500);

  const allBookings = getStoredBookings();

  const selectedBooking = allBookings.find(
    (booking) => booking.id === id
  );

  if (!selectedBooking) {
    throw new Error("Booking not found");
  }

  return selectedBooking;
}

export async function cancelBooking(
  id: string
): Promise<Booking> {
  await delay(500);

  const allBookings = getStoredBookings();

  const selectedBooking = allBookings.find(
    (booking) => booking.id === id
  );

  if (!selectedBooking) {
    throw new Error("Booking not found");
  }

  if (selectedBooking.status !== "confirmed") {
    throw new Error(
      "Can't Cancel! This booking is no longer confirmed."
    );
  }

  const updatedBooking: Booking = {
    ...selectedBooking,
    status: "cancelled",
  };

  const updatedBookings = allBookings.map((booking) =>
    booking.id === id
      ? updatedBooking
      : booking
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedBookings)
  );

  return updatedBooking;
}