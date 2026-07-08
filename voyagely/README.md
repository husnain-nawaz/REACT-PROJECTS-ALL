# Voyagely — Travel Booking App

A small full-featured travel booking app built with React (JavaScript), React Router, and Tailwind CSS.

## Features

- Browse and search/filter destinations
- Live country data (flag, capital, currency) pulled from the free, keyless **REST Countries API** (https://restcountries.com)
- Book a trip with a date, traveler count, and contact info
- "My bookings" page with a boarding-pass style confirmation, storable and cancellable
- Admin panel (`/admin/login`, demo credentials `admin` / `admin123`):
  - Dashboard with live stats (destinations, active bookings, revenue)
  - Manage destinations (add / edit / delete)
  - Manage bookings (cancel / delete)

Data persists in the browser via `localStorage` — no backend server required.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  api/countriesApi.js        Free REST Countries API wrapper
  components/                Shared UI components
  context/BookingContext.jsx Global state (destinations, bookings, admin auth)
  data/destinations.js       Seed destination data
  pages/                     Home, MyBookings
  pages/admin/               AdminLogin, AdminDashboard, AdminDestinations, AdminBookings
  utils/storage.js           localStorage helpers
  App.jsx                    Routes
  main.jsx                   Entry point
```

## Notes

- Swap the demo admin credentials in `src/context/BookingContext.jsx` before deploying anywhere real — this is a client-side-only demo auth, not secure for production.
- To connect a real backend, replace the `localStorage` calls in `BookingContext.jsx` with API calls (e.g. `fetch`) to your server.
