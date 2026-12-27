
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { cancelBooking } from "../api/bookingsApi";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface CancelBookingProps {
  bookingId: string;
  studentName: string;
}

export function CancelBooking({
  bookingId,
  studentName,
}: CancelBookingProps) {


  const queryClient = useQueryClient();

  const cancelMutation = useMutation({
    mutationFn: (id: string) => cancelBooking(id),

onSuccess:()=>{
 
queryClient.invalidateQueries({
queryKey:["booking"]
})

  queryClient.invalidateQueries({
    queryKey:["bookings"]
  });
   toast.success("Booking cancelled successfully.");
  
  },

  onError: (error) => {
    toast.error(error.message);
 queryClient.invalidateQueries({
  queryKey:["booking"]
 })
 queryClient.invalidateQueries({
  queryKey:["bookings"]
 })
   
    
},
  });

  return (
    <div>
      <AlertDialog >
       
  
        <AlertDialogTrigger>
          <button className="block w-full cursor-pointer rounded-xl bg-red-600 px-5 py-3 text-center font-semibold text-white hover:bg-red-700">
            Cancel Booking
          </button>
        </AlertDialogTrigger>

        <AlertDialogContent className="border border-slate-300 bg-slate-100 shadow-xl">
          <AlertDialogHeader>
            <AlertDialogTitle>
              Cancel this booking?
            </AlertDialogTitle>

            <AlertDialogDescription>
              Are you sure you want to cancel the booking for
              {studentName}? 
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel
              disabled={cancelMutation.isPending}
              className="rounded-xl border border-slate-300 bg-white px-5 font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-400 hover:bg-slate-100 hover:text-slate-900 hover:shadow-md"
            >
              Keep Booking
            </AlertDialogCancel>

            <AlertDialogAction
              disabled={cancelMutation.isPending}
              onClick={(event) => {
               event.preventDefault();
                cancelMutation.mutate(bookingId);
              }}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              {cancelMutation.isPending
                ? "Cancelling..."
                : "Confirm Cancellation"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}