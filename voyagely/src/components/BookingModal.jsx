import React, { useState } from "react";
import { X, Calendar, Users } from "lucide-react";
import { useBooking } from "../context/BookingContext.jsx";
import { useNavigate } from "react-router-dom";

export default function BookingModal({ destination, onClose }) {
  const { addBooking } = useBooking();
  const navigate = useNavigate();
  const [form, setForm] = useState({ date: "", travelers: 1, name: "", email: "" });
  const total = destination.price * Number(form.travelers || 1);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.date || !form.name || !form.email) return;
    const booking = addBooking(destination, form);
    onClose();
    navigate("/my-bookings", { state: { justBookedCode: booking.code } });
  }

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-md bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden">
        <div className={`h-24 bg-gradient-to-br ${destination.palette} p-4 flex items-end justify-between`}>
          <div>
            <h2 className="text-xl font-serif italic text-white">{destination.name}</h2>
            <p className="text-xs text-white/80">
              {destination.country} · {destination.days} days
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-black/30 flex items-center justify-center text-white"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="text-xs text-slate-400 mb-1 flex items-center gap-1">
              <Calendar className="w-3 h-3" /> Departure date
            </label>
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-400 text-slate-100"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1 flex items-center gap-1">
              <Users className="w-3 h-3" /> Travelers
            </label>
            <input
              type="number"
              min="1"
              max="8"
              required
              value={form.travelers}
              onChange={(e) => setForm({ ...form, travelers: e.target.value })}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-400 text-slate-100"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1 block">Full name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Jane Doe"
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-400 placeholder:text-slate-600 text-slate-100"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1 block">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="jane@example.com"
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-400 placeholder:text-slate-600 text-slate-100"
            />
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-sm">
            <span className="text-slate-400">Total</span>
            <span className="text-lg font-medium text-amber-400">${total}</span>
          </div>

          <button
            type="submit"
            className="w-full bg-amber-400 text-slate-900 font-medium rounded-lg py-2.5 text-sm hover:bg-amber-300 transition"
          >
            Confirm booking
          </button>
        </form>
      </div>
    </div>
  );
}
