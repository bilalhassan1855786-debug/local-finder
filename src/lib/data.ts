import { Place } from "@/types/place";

export const places: Place[] = [
  {
    id: "1",
    name: "Pizza Hub",
    type: "restaurant",
    rating: 4.5,
    priceLevel: "medium",
    lat: 31.5204,
    lng: 74.3587,
    openNow: true,
  },
  {
    id: "2",
    name: "Coffee Corner",
    type: "cafe",
    rating: 4.2,
    priceLevel: "low",
    lat: 31.522,
    lng: 74.36,
    openNow: true,
  },
  {
    id: "3",
    name: "Tech Store",
    type: "shop",
    rating: 4.0,
    priceLevel: "high",
    lat: 31.518,
    lng: 74.355,
    openNow: false,
  },
];