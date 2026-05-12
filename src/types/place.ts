export type Place = {
  id: string;
  name: string;
  type: "restaurant" | "shop" | "cafe";
  rating: number;
  priceLevel: "low" | "medium" | "high";
  lat: number;
  lng: number;
  openNow: boolean;
};