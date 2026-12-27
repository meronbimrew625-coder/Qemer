
import { useState } from "react";

import { CarFront } from "lucide-react";
import { Toaster } from "./components/ui/sonner";
import { getBookings } from "./api/bookingsApi";

import { getColumns } from "./dashcomponent/Columns";
import { BookingTable } from "./dashcomponent/BookingTable";
import { BookingDetails } from "./dashcomponent/BookingDetails";
import {
  useQuery,
 useQueryClient,

} from "@tanstack/react-query";

import type { BookingFilters } from "./types/bookings";

function App() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<
    BookingFilters["status"]
  >("all");
 
const queryClient=useQueryClient()
  const [selectedBookingId, setSelectedBookingId] =
    useState<string | null>(null);

const columns = getColumns();

  const {
    data: bookings = [],
    isFetching,
    isError,
    error,
  } = useQuery({
    queryKey: ["bookings", search, status],
    queryFn: () => getBookings({ search, status }),
   
  });

  if (isError) {
    return (
      <div className="m-8 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
        <h2 className="font-semibold">
          Unable to load bookings
        </h2>
        <p className="mt-1 text-sm">{error.message}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto mb-8 flex max-w-[1600px] items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-200">
          <CarFront size={30} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Driving School Dashboard
          </h1>
          
        </div>
      </div>

      <div className="mx-auto max-w-[1000px]">
        {isFetching && (
          <p className="mb-3 text-sm font-medium text-blue-600">
            Loading bookings...
          </p>
        )}

        <BookingTable
          columns={columns}
          data={bookings}
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
          isFetching={isFetching}
          onRowClick={setSelectedBookingId}
        />
      </div>

      <BookingDetails
        bookingId={selectedBookingId}
        open={selectedBookingId !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedBookingId(null);
          }
          queryClient.invalidateQueries({
            queryKey:["bookings"]
          })
         
        }}
      />

     <Toaster richColors position="top-right" />
    </div>
  );
}

export default App;
