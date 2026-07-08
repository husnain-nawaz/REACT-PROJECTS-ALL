import React from "react";
import { Plane } from "lucide-react";

export default function BoardingPass({ booking, actions }) {
  const isCancelled = booking.status === "cancelled";

  return (
    <div
      className={`relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden text-left ${
        isCancelled ? "opacity-50" : ""
      }`}
    >
      <div className={`bg-gradient-to-br ${booking.palette} p-5`}>
        <div className="flex justify-between items-start text-white">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-white/70">Destination</p>
            <p className="text-xl font-serif italic">{booking.destinationName}</p>
            <p className="text-xs text-white/70">{booking.country}</p>
          </div>
          <Plane className="w-6 h-6" />
        </div>
      </div>

      <div className="relative px-5 py-4">
        <div className="absolute -left-3 -top-3 w-6 h-6 rounded-full bg-slate-950 border border-slate-800" />
        <div className="absolute -right-3 -top-3 w-6 h-6 rounded-full bg-slate-950 border border-slate-800" />
        <div className="border-t border-dashed border-slate-700 -mx-5 mb-4" />

        <div className="grid grid-cols-2 gap-4 text-sm font-mono text-slate-200">
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">Passenger</p>
            <p>{booking.name}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">Booking code</p>
            <p className="text-amber-400">{booking.code}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">Departure</p>
            <p>{booking.date}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">Travelers</p>
            <p>{booking.travelers}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">Duration</p>
            <p>{booking.days} days</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">Total paid</p>
            <p className="text-amber-400">${booking.total}</p>
          </div>
        </div>

        <p className="mt-3 text-[11px] uppercase tracking-widest text-slate-500">
          Status:{" "}
          <span className={isCancelled ? "text-red-400" : "text-emerald-400"}>
            {booking.status}
          </span>
        </p>

        {actions && <div className="mt-4 flex gap-2">{actions}</div>}
      </div>
    </div>
  );
}
