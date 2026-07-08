import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Plane, ShieldCheck } from "lucide-react";
import { useBooking } from "../context/BookingContext.jsx";

export default function Header() {
  const { isAdmin } = useBooking();

  const linkClass = ({ isActive }) =>
    `text-sm transition ${isActive ? "text-amber-400" : "text-slate-400 hover:text-slate-200"}`;

  return (
    <header className="border-b border-slate-800 sticky top-0 bg-slate-950/90 backdrop-blur z-20">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center rotate-45">
            <Plane className="w-4 h-4 text-slate-900 -rotate-45" strokeWidth={2.5} />
          </div>
          <span className="text-lg tracking-tight font-serif italic text-slate-100">
            Voyagely
          </span>
        </Link>

        <nav className="flex items-center gap-5">
          <NavLink to="/" end className={linkClass}>
            Explore
          </NavLink>
          <NavLink to="/my-bookings" className={linkClass}>
            My bookings
          </NavLink>
          <NavLink
            to={isAdmin ? "/admin" : "/admin/login"}
            className="flex items-center gap-1 text-xs border border-slate-800 hover:border-slate-600 rounded-full px-3 py-1.5 text-slate-400"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Admin
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
