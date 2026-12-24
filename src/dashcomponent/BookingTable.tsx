
import {
  useTable,
  type ColumnDef,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { ChevronDown } from "lucide-react";
import { features } from "./data-table-features";
import type { DataTableFeatures } from "./data-table-features";
import type {
  BookingFilters,
  BookingSummary,
} from "../types/bookings";

interface BookingTableProps {
  columns: ColumnDef<DataTableFeatures, BookingSummary>[];
  data: BookingSummary[];
  search: string;
  onSearchChange: (value: string) => void;
  status: BookingFilters["status"];
  onStatusChange: (value: BookingFilters["status"]) => void;
  isFetching: boolean;
  onRowClick: (id: string) => void;
}

export function BookingTable({
  columns,
  data,
  search,
  onSearchChange,
  status,
  onStatusChange,
  isFetching,
  onRowClick,
}: BookingTableProps) {
  const table = useTable({
    features,
    data,
    columns,
  });

  return (
    <div className="w-full overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="flex items-center justify-start gap-3 border-b border-slate-200 bg-white px-8 py-8">
        <Input
          placeholder="Search by student name or booking ID..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          className="h-12 w-full max-w-[400px] rounded-xl border-slate-200 bg-white px-4 text-base shadow-sm placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-blue-500"
        />

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="outline"
                className="h-12 w-[156px] justify-between rounded-xl border border-slate-200 bg-white px-6 text-base font-semibold text-slate-900 shadow-sm hover:bg-slate-50"
              >
                {status === "all"
                  ? "All"
                  : status.charAt(0).toUpperCase() + status.slice(1)}
                <ChevronDown className="ml-2 h-5 w-5" />
              </Button>
            }
          />

          <DropdownMenuContent
            align="start"
            className="w-[156px] rounded-xl border border-slate-300 bg-white p-1.5 shadow-lg"
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="px-3 py-3 text-sm font-semibold text-slate-500">
                Filter by status
              </DropdownMenuLabel>

              <DropdownMenuItem
                onClick={() => onStatusChange("all")}
                className="cursor-pointer rounded-lg px-3 py-4 text-base font-semibold text-slate-900 outline-none focus:bg-blue-50 focus:text-blue-700"
              >
                All
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => onStatusChange("confirmed")}
                className="cursor-pointer rounded-lg px-3 py-4 text-base font-semibold text-slate-900 outline-none focus:bg-blue-50 focus:text-blue-700"
              >
                Confirmed
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => onStatusChange("completed")}
                className="cursor-pointer rounded-lg px-3 py-4 text-base font-semibold text-slate-900 outline-none focus:bg-blue-50 focus:text-blue-700"
              >
                Completed
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => onStatusChange("cancelled")}
                className="cursor-pointer rounded-lg px-3 py-4 text-base font-semibold text-slate-900 outline-none focus:bg-blue-50 focus:text-blue-700"
              >
                Cancelled
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="w-full overflow-x-auto">
        <Table className="w-full">
          <TableHeader className="bg-slate-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                className="h-[78px] border-b border-slate-300 hover:bg-slate-50"
              >
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="h-[78px] whitespace-nowrap px-6 text-base font-bold text-slate-700"
                  >
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  onClick={() => onRowClick(row.original.id)}
                  className="h-[81px] cursor-pointer border-b border-slate-300 transition-colors hover:bg-blue-50/40"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="h-[81px] whitespace-nowrap px-6 text-base text-slate-600"
                    >
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : isFetching ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-32 text-center"
                >
                  <span className="animate-pulse text-base font-semibold text-blue-600">
                    Loading Bookings...
                  </span>
                </TableCell>
              </TableRow>
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-32 text-center text-sm text-slate-500"
                >
                  No bookings found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
