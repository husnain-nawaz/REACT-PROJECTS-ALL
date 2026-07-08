import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Trash2, Undo2, Ban } from "lucide-react";
import { useBooking } from "../../context/BookingContext.jsx";

export default function AdminBookings() {
  const { bookings, cancelBooking, deleteBooking } = useBooking();

  return (
    <main className="max-w-4xl mx-auto px-5 py-10">
      <Link to="/admin" className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 mb-6 w-fit">
        <ArrowLeft className="w-3 h-3" /> Back to dashboard
      </Link>

      <h1 className="text-2xl font-serif italic text-slate-50 mb-6">Bookings</h1>

      {bookings.length === 0 ? (
        <p className="text-slate-500 text-sm py-10 text-center border border-dashed border-slate-800 rounded-2xl">
          No bookings yet.
        </p>
      ) : (
        <div className="overflow-x-auto border border-slate-800 rounded-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500 border-b border-slate-800">
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Destination</th>
                <th className="px-4 py-3">Traveler</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b border-slate-800/60 last:border-0">
                  <td className="px-4 py-3 font-mono text-amber-400">{b.code}</td>
                  <td className="px-4 py-3 text-slate-200">{b.destinationName}</td>
                  <td className="px-4 py-3 text-slate-400">
                    {b.name}
                    <div className="text-xs text-slate-600">{b.email}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-400">{b.date}</td>
                  <td className="px-4 py-3 text-slate-200">${b.total}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        b.status === "confirmed"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2 justify-end">
                      {b.status === "confirmed" ? (
                        <button
                          onClick={() => cancelBooking(b.id)}
                          className="text-slate-500 hover:text-red-400"
                          title="Cancel"
                        >
                          <Ban className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => cancelBooking(b.id)}
                          className="text-slate-500 hover:text-emerald-400"
                          title="Restore (not applicable, kept for demo)"
                          disabled
                        >
                          <Undo2 className="w-4 h-4 opacity-30" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteBooking(b.id)}
                        className="text-slate-500 hover:text-red-400"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
