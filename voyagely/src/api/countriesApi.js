// Free, keyless public API: https://restcountries.com
// Used to enrich each destination card with live country facts
// (flag emoji, capital, region, population) instead of hardcoded data.

const BASE_URL = "https://restcountries.com/v3.1/name";

export async function fetchCountryInfo(countryName) {
  try {
    const res = await fetch(
      `${BASE_URL}/${encodeURIComponent(countryName)}?fields=name,flag,capital,region,population,currencies`
    );
    if (!res.ok) throw new Error("Country not found");
    const data = await res.json();
    const c = Array.isArray(data) ? data[0] : data;
    if (!c) return null;

    const currencyCode = c.currencies ? Object.keys(c.currencies)[0] : null;

    return {
      flag: c.flag || "",
      capital: c.capital?.[0] || "Unknown",
      region: c.region || "Unknown",
      population: c.population || 0,
      currency: currencyCode || "N/A",
    };
  } catch (err) {
    console.warn(`Could not fetch country info for ${countryName}:`, err.message);
    return null;
  }
}

export async function fetchManyCountryInfo(countryNames) {
  const entries = await Promise.all(
    countryNames.map(async (name) => [name, await fetchCountryInfo(name)])
  );
  return Object.fromEntries(entries);
}
