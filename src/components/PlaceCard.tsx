import { Place } from "@/types/place";

export default function PlaceCard({ place }: { place: Place }) {
  return (
    <div className="border p-4 rounded-xl shadow-sm">
      <h2 className="font-bold text-lg">{place.name}</h2>

      <p>Type: {place.type}</p>
      <p>Rating: ⭐ {place.rating}</p>
      <p>Price: {place.priceLevel}</p>

      <p className={place.openNow ? "text-green-600" : "text-red-600"}>
        {place.openNow ? "Open Now" : "Closed"}
      </p>
    </div>
  );
}