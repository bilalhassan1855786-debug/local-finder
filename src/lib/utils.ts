import { Place } from "@/types/place";

export function filterPlaces(
  places: Place[],
  type: string,
  search: string,
  openOnly: boolean
) {
  return places.filter((place) => {
    const matchType = type === "all" || place.type === type;
    const matchSearch = place.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchOpen = openOnly ? place.openNow : true;

    return matchType && matchSearch && matchOpen;
  });
}