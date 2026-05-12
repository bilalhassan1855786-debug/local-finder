"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Filters from "@/components/Filters";
import PlaceCard from "@/components/PlaceCard";
import { places } from "@/lib/data";
import { filterPlaces } from "@/lib/utils";
import { useLocation } from "@/hooks/useLocation";
import dynamic from "next/dynamic";

// ✅ renamed to avoid conflict
const MapComponent = dynamic(() => import("@/components/Map"), {
  ssr: false,
});

export default function Home() {
  const [type, setType] = useState("all");
  const [search, setSearch] = useState("");
  const [openOnly, setOpenOnly] = useState(false);

  const location = useLocation();

  const filtered = filterPlaces(places, type, search, openOnly);

  return (
    <div>
      <Navbar />

      {/* NEAR ME BUTTON */}
      <div className="p-4">
        <button
          className="bg-black text-white px-4 py-2 rounded"
          onClick={() => {
            if (location) {
              alert(
                `Your Location: ${location.lat}, ${location.lng}`
              );
            } else {
              alert("Location not available yet");
            }
          }}
        >
          📍 Near Me
        </button>
      </div>

      <Filters
        type={type}
        setType={setType}
        search={search}
        setSearch={setSearch}
        openOnly={openOnly}
        setOpenOnly={setOpenOnly}
      />

      {/* ✅ FIXED MAP USAGE */}
      <MapComponent places={filtered} />

      <div className="grid md:grid-cols-3 gap-4 p-4">
        {filtered.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>
    </div>
  );
}