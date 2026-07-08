import React from "react";
import { useLocation } from "react-router-dom";
import { useBooking } from "../context/BookingContext.jsx";
import BoardingPass from "../components/BoardingPass.jsx";
import { Check } from "lucide-react";

export default function MyBookings() {
  const { bookings, cancelBooking } = useBooking();
  const location = useLocation();
  const justBookedCode = location.state?.justBookedCode;

  return (
    <main className="max-w-3xl mx-auto px-5 py-10">
      <h1 className="text-2xl font-serif italic mb-1 text-slate-50">My bookings</h1>
      <p className="text-slate-500 text-sm mb-8">
        Every trip you've booked, stored right on this device.
      </p>

      {justBookedCode && (
        <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm rounded-lg px-4 py-3 mb-6">
          <Check className="w-4 h-4" />
          Booking confirmed — code {justBookedCode}
        </div>
      )}

      {bookings.length === 0 ? (
        <p className="text-slate-500 text-sm py-10 text-center border border-dashed border-slate-800 rounded-2xl">
          No bookings yet. Head to Explore to plan your first trip.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {bookings.map((b) => (
            <BoardingPass
              key={b.id}
              booking={b}
              actions={
                b.status === "confirmed" && (
                  <button
                    onClick={() => cancelBooking(b.id)}
                    className="text-xs border border-slate-800 hover:border-red-500/50 hover:text-red-400 rounded-lg px-3 py-1.5 text-slate-400"
                  >
                    Cancel booking
                  </button>
                )
              }
            />
          ))}
        </div>
      )}
    </main>
  );
}
