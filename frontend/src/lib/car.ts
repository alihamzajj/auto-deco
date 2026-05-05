export type CarStatus = "active" | "sold" | "pending";

export interface Car {
  id: string;
  name: string;
  model: string;
  year: number;
  price: number;
  location: string;
  color: string;
  highlight: string;
  image: string;
  gallery: string[];
  seats: number;
  mileage: number;
  fuel: "Petrol" | "Diesel" | "Electric" | "Hybrid";
  transmission: "Automatic" | "Manual";
  condition: "New" | "Used" | "Excellent";
  description: string;
  seller: {
    name: string;
    phone: string;
    location: string;
    verified: boolean;
    avatar: string;
  };
  views: number;
  postedAt: string;
  status: CarStatus;
  popularity: number;
}

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);

export const formatMiles = (m: number) => new Intl.NumberFormat("en-US").format(m) + " mi";
