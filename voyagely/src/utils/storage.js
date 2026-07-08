const KEYS = {
  BOOKINGS: "voyagely_bookings",
  DESTINATIONS: "voyagely_destinations",
  ADMIN_SESSION: "voyagely_admin_session",
};

export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const StorageKeys = KEYS;

export function genBookingCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  let code = "";
  for (let i = 0; i < 2; i++) code += letters[Math.floor(Math.random() * letters.length)];
  code += Math.floor(1000 + Math.random() * 9000);
  return code;
}

export function genId(prefix = "id") {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
}
