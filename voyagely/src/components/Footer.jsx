import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 mt-16">
      <div className="max-w-6xl mx-auto px-5 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <span>&copy; {new Date().getFullYear()} Voyagely. Small trips, well planned.</span>
        <span>Country data via restcountries.com</span>
      </div>
    </footer>
  );
}
