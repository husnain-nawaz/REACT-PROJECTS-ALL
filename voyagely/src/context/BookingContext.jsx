import React, { createContext, useContext, useEffect, useState } from "react";
import { SEED_DESTINATIONS } from "../data/destinations.js";
import { loadJSON, saveJSON, StorageKeys, genBookingCode, genId } from "../utils/storage.js";

const BookingContext = createContext(null);

// Demo admin credentials (for a real app this would be a backend-verified login)
const ADMIN_CREDENTIALS = { username: "admin", password: "admin123" };

export function BookingProvider({ children }) {
  const [destinations, setDestinations] = useState(() =>
    loadJSON(StorageKeys.DESTINATIONS, SEED_DESTINATIONS)
  );
  const [bookings, setBookings] = useState(() => loadJSON(StorageKeys.BOOKINGS, []));
  const [isAdmin, setIsAdmin] = useState(() => loadJSON(StorageKeys.ADMIN_SESSION, false));

  useEffect(() => saveJSON(StorageKeys.DESTINATIONS, destinations), [destinations]);
  useEffect(() => saveJSON(StorageKeys.BOOKINGS, bookings), [bookings]);
  useEffect(() => saveJSON(StorageKeys.ADMIN_SESSION, isAdmin), [isAdmin]);

  function addBooking(destination, formData) {
    const total = Number(destination.price) * Number(formData.travelers || 1);
    const booking = {
      id: genId("bk"),
      code: genBookingCode(),
      destinationId: destination.id,
      destinationName: destination.name,
      country: destination.country,
      palette: destination.palette,
      days: destination.days,
      date: formData.date,
      travelers: formData.travelers,
      name: formData.name,
      email: formData.email,
      total,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [booking, ...prev]);
    return booking;
  }

  function cancelBooking(bookingId) {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: "cancelled" } : b))
    );
  }

  function deleteBooking(bookingId) {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  }

  function addDestination(dest) {
    setDestinations((prev) => [...prev, { ...dest, id: genId("d") }]);
  }

  function updateDestination(id, updates) {
    setDestinations((prev) => prev.map((d) => (d.id === id ? { ...d, ...updates } : d)));
  }

  function deleteDestination(id) {
    setDestinations((prev) => prev.filter((d) => d.id !== id));
  }

  function login(username, password) {
    const ok =
      username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password;
    if (ok) setIsAdmin(true);
    return ok;
  }

  function logout() {
    setIsAdmin(false);
  }

  const value = {
    destinations,
    bookings,
    isAdmin,
    addBooking,
    cancelBooking,
    deleteBooking,
    addDestination,
    updateDestination,
    deleteDestination,
    login,
    logout,
  };

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}
