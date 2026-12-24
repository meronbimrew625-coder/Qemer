
import { createColumnHelper } from "@tanstack/react-table";

import type { BookingSummary } from "../types/bookings";
import type { DataTableFeatures } from "./data-table-features";

import { Badge } from "@/components/ui/badge";

const columnHelper =
  createColumnHelper<DataTableFeatures, BookingSummary>();

export function getColumns(

) {
  return columnHelper.columns([
    columnHelper.accessor("id", {
      header: "Booking ID",
      cell: (info) => (
        <span className="font-semibold text-blue-700">
          {info.getValue()}
        </span>
      ),
    }),

    columnHelper.accessor("studentName", {
      header: "Student",
      cell: (info) => (
        <span className="font-semibold text-slate-800">
          {info.getValue()}
        </span>
      ),
    }),

    columnHelper.accessor("instructor", {
      header: "Instructor",
      cell: (info) => (
        <span className="text-slate-600">
          {info.getValue()}
        </span>
      ),
    }),

    columnHelper.accessor("date", {
      header: "Date",
      cell: (info) => (
        <span className="text-slate-600">
          {info.getValue()}
        </span>
      ),
    }),

    columnHelper.accessor("time", {
      header: "Time",
      cell: (info) => (
        <span className="text-slate-600">
          {info.getValue()}
        </span>
      ),
    }),
   

    columnHelper.accessor("status", {
      header: "Status",
      cell: (info) => {
        const status = info.getValue();

        return (
          <Badge
            variant="outline"
            className={`inline-flex min-w-[100px] items-center justify-center rounded-full border px-3 py-3 text-sm font-semibold shadow-sm ${
              status === "confirmed"
                ? "border-green-200 bg-green-50 text-green-700"
                : status === "completed"
                  ? "border-blue-200 bg-blue-50 text-blue-700"
                  : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        );
      },
    }),



  ]);
}
