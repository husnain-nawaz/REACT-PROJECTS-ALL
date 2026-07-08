import React from "react";
import { Search } from "lucide-react";
import { TAGS } from "../data/destinations.js";

export default function SearchFilter({ query, setQuery, activeTag, setActiveTag }) {
  return (
    <section className="mb-10">
      <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 max-w-lg">
        <Search className="w-4 h-4 text-slate-500 shrink-0" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search destination or country"
          className="bg-transparent outline-none w-full text-sm placeholder:text-slate-600 text-slate-100"
        />
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-3 py-1.5 rounded-full text-xs border transition ${
              activeTag === tag
                ? "bg-amber-400 text-slate-900 border-amber-400 font-medium"
                : "border-slate-800 text-slate-400 hover:border-slate-600"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </section>
  );
}
