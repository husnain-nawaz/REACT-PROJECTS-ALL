import React, { useEffect, useState } from "react";
import { MapPin, Star } from "lucide-react";
import { fetchCountryInfo } from "../api/countriesApi.js";

export default function DestinationCard({ destination, onSelect }) {
  const [countryInfo, setCountryInfo] = useState(null);

  useEffect(() => {
    let active = true;
    fetchCountryInfo(destination.country).then((info) => {
      if (active) setCountryInfo(info);
    });
    return () => {
      active = false;
    };
  }, [destination.country]);

  return (
    <button
      onClick={() => onSelect(destination)}
      className="text-left group rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 hover:border-slate-600 transition"
    >
      <div className={`h-32 bg-gradient-to-br ${destination.palette} relative`}>
        <span className="absolute top-3 left-3 text-[11px] bg-slate-950/60 text-slate-100 px-2 py-1 rounded-full">
          {destination.tag}
        </span>
        <span className="absolute bottom-3 right-3 flex items-center gap-1 text-[11px] bg-slate-950/60 text-slate-100 px-2 py-1 rounded-full">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          {destination.rating}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-baseline justify-between mb-1">
          <h3 className="font-serif italic text-lg text-slate-100">
            {destination.name} {countryInfo?.flag || ""}
          </h3>
          <span className="text-sm text-amber-400 font-medium">${destination.price}</span>
        </div>
        <p className="text-xs text-slate-500 flex items-center gap-1 mb-2">
          <MapPin className="w-3 h-3" /> {destination.country} · {destination.days} days
        </p>
        <p className="text-sm text-slate-400 mb-2">{destination.tagline}</p>
        {countryInfo && (
          <p className="text-[11px] text-slate-600">
            Capital: {countryInfo.capital} · Currency: {countryInfo.currency}
          </p>
        )}
      </div>
    </button>
  );
}
