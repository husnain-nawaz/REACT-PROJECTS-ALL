import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useBooking } from "../../context/BookingContext.jsx";
import { LogOut, MapPin, Ticket, DollarSign } from "lucide-react";

export default function AdminDashboard() {
  const { destinations, bookings, logout } = useBooking();
  const navigate = useNavigate();

  const activeBookings = bookings.filter((b) => b.status === "confirmed");
  const revenue = activeBookings.reduce((sum, b) => sum + b.total, 0);

  function handleLogout() {
    logout();
    navigate("/");
  }

  const stats = [
    { label: "Destinations", value: destinations.length, icon: MapPin },
    { label: "Active bookings", value: activeBookings.length, icon: Ticket },
    { label: "Revenue", value: `$${revenue}`, icon: DollarSign },
  ];

  return (
    <main className="max-w-5xl mx-auto px-5 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif italic text-slate-50">Admin dashboard</h1>
          <p className="text-slate-500 text-sm">Manage destinations and bookings.</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-xs border border-slate-800 hover:border-slate-600 rounded-lg px-3 py-2 text-slate-400"
        >
          <LogOut className="w-3.5 h-3.5" /> Log out
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-amber-400/10 flex items-center justify-center">
              <Icon className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500">{label}</p>
              <p className="text-xl font-medium text-slate-100">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/admin/destinations"
          className="border border-slate-800 hover:border-slate-600 rounded-2xl p-6 transition"
        >
          <h3 className="font-serif italic text-lg text-slate-100 mb-1">Manage destinations</h3>
          <p className="text-sm text-slate-500">Add, edit, or remove trips from the catalogue.</p>
        </Link>
        <Link
          to="/admin/bookings"
          className="border border-slate-800 hover:border-slate-600 rounded-2xl p-6 transition"
        >
          <h3 className="font-serif italic text-lg text-slate-100 mb-1">Manage bookings</h3>
          <p className="text-sm text-slate-500">Review, cancel, or delete customer bookings.</p>
        </Link>
      </div>
    </main>
  );
}
