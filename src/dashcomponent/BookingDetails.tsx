
import { useQuery } from "@tanstack/react-query";

import {
  CarFront,
  CalendarDays,
  Clock,
  MapPin,
  UserRound,
  GraduationCap,
  BookOpen,
  Hash,
} from "lucide-react";

import { getBookingById, } from "../api/bookingsApi";

import { CancelBooking } from "../dashcomponent/cancelBooking";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

interface BookingDetailsProps {
  bookingId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BookingDetails({
  bookingId,
  open,
  onOpenChange,
}: BookingDetailsProps) {
  const {
    data: selectedBooking,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["booking", bookingId],
    queryFn: () => getBookingById(bookingId!),
    enabled: open,
   
  });

  const statusStyles = {
    confirmed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    completed: "bg-blue-50 text-blue-700 ring-blue-200",
    cancelled: "bg-red-50 text-red-700 ring-red-200",
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto border-l border-slate-200 bg-slate-50 p-0 sm:max-w-lg">
        <SheetHeader className="border-b border-slate-200 bg-white px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <CarFront size={24} />
            </div>

            <div>
              <SheetTitle className="text-xl font-bold text-slate-900">
                Booking Details
              </SheetTitle>

              <SheetDescription className="mt-1">
                Complete lesson information
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-5 px-6 py-6">
          {isLoading && (
            <div className="rounded-xl border border-blue-100 bg-blue-50 p-5 text-sm font-medium text-blue-700">
              Loading booking details...
            </div>
          )}

          {isError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
              {error.message}
            </div>
          )}

          {selectedBooking && (
            <>
              <div className="rounded-2xl bg-blue-600 p-5 text-white shadow-lg shadow-blue-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-100">
                      Booking reference
                    </p>

                    <h2 className="mt-1 text-2xl font-bold">
                      {selectedBooking.id}
                    </h2>
                  </div>

                  <div className="rounded-xl bg-white/15 p-3">
                    <Hash size={24} />
                  </div>
                </div>

                <div className="mt-5 border-t border-white/20 pt-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold capitalize ring-1 ring-inset ${
                      statusStyles[selectedBooking.status]
                    }`}
                  >
                    {selectedBooking.status}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
                  People
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <UserRound size={19} />
                    </div>

                    <p className="text-xs text-slate-500">
                      Student
                    </p>

                    <p className="mt-1 text-sm font-bold text-slate-900">
                      {selectedBooking.studentName}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                      <GraduationCap size={19} />
                    </div>

                    <p className="text-xs text-slate-500">
                      Instructor
                    </p>

                    <p className="mt-1 text-sm font-bold text-slate-900">
                      {selectedBooking.instructor}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
                  Lesson Schedule
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                      <CalendarDays size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">
                        Date
                      </p>

                      <p className="mt-1 text-sm font-bold text-slate-900">
                        {selectedBooking.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                      <Clock size={20} />
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Time
                      </p>

                      <p className="mt-1 text-sm font-bold text-slate-900">
                        {selectedBooking.time}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
                  Pickup Information
                </h3>

                <div className="overflow-hidden rounded-xl border border-blue-200 bg-white">
                  <div className="flex items-center gap-2 bg-blue-50 px-5 py-3 text-blue-700">
                    <MapPin size={20} />

                    <span className="text-sm font-bold">
                      Addis Ababa Pickup Point
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-base font-bold text-slate-900">
                      {selectedBooking.pickupLocation}
                    </p>

                    <p className="mt-2 text-xs text-slate-500">
                      Student's designated lesson pickup location
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
                  Lesson Information
                </h3>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="mb-3 flex items-center gap-2 text-slate-700">
                    <BookOpen size={19} />

                    <span className="text-sm font-bold">
                      Lesson Notes
                    </span>
                  </div>

                  <p className="text-sm leading-7 text-slate-600">
                    {selectedBooking.lessonNotes}
                  </p>
                </div>
              </div>

              {selectedBooking.status === "confirmed" 
                       && (
                <CancelBooking
                  bookingId={selectedBooking.id}
                  studentName={selectedBooking.studentName}
                />
              )}

              {selectedBooking.status === "cancelled"
               && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm font-semibold text-red-700">
                  This booking has been cancelled.
                </div>)}
              {selectedBooking.status === "completed" && (
                <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-center text-sm font-semibold text-green-700">
                  This booking is Completed.
                </div>
              )}
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
