import React, { useMemo, useState } from "react";
import { useBooking } from "../context/BookingContext.jsx";
import SearchFilter from "../components/SearchFilter.jsx";
import DestinationCard from "../components/DestinationCard.jsx";
import BookingModal from "../components/BookingModal.jsx";

export default function Home() {
  const { destinations } = useBooking();
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return destinations.filter((d) => {
      const matchesTag = activeTag === "All" || d.tag === activeTag;
      const matchesQuery =
        query.trim() === "" ||
        d.name.toLowerCase().includes(query.toLowerCase()) ||
        d.country.toLowerCase().includes(query.toLowerCase());
      return matchesTag && matchesQuery;
    });
  }, [destinations, query, activeTag]);

  return (
    <main className="max-w-6xl mx-auto px-5 py-10">
      <h1 className="text-3xl sm:text-4xl font-serif italic mb-2 text-slate-50">
        Where to, next?
      </h1>
      <p className="text-slate-400 mb-6 text-sm">
        Hand-picked trips, booked in under a minute.
      </p>

      <SearchFilter
        query={query}
        setQuery={setQuery}
        activeTag={activeTag}
        setActiveTag={setActiveTag}
      />

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((d) => (
          <DestinationCard key={d.id} destination={d} onSelect={setSelected} />
        ))}

        {filtered.length === 0 && (
          <p className="text-slate-500 text-sm col-span-full text-center py-10">
            No trips match that search. Try a different destination.
          </p>
        )}
      </section>

      {selected && (
        <BookingModal destination={selected} onClose={() => setSelected(null)} />
      )}
    </main>
  );
}
