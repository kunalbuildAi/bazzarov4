import { StoreLocation } from "@/lib/types";

export const locations: StoreLocation[] = [
  {
    slug: "mumbai",
    city: "Mumbai",
    country: "India",
    address: "Kala Ghoda Arts Precinct, Fort, Mumbai",
    postcode: "400001",
    phone: "hello@bazzaro.com",
    hours: "Mon–Sat 11:00–20:00, Sun 12:00–18:00",
  },
  {
    slug: "bengaluru",
    city: "Bengaluru",
    country: "India",
    address: "12th Main Road, Indiranagar, Bengaluru",
    postcode: "560038",
    phone: "hello@bazzaro.com",
    hours: "Mon–Sat 11:00–20:00, Sun 12:00–18:00",
  },
  {
    slug: "new-delhi",
    city: "New Delhi",
    country: "India",
    address: "Hauz Khas Village, New Delhi",
    postcode: "110016",
    phone: "hello@bazzaro.com",
    hours: "Mon–Sat 11:00–20:00, Sun 12:00–18:00",
  },
  {
    slug: "online-flagship",
    city: "Online Studio & Atelier",
    country: "India",
    address: "Every Art Tote ₹600 · Tracked Doorstep Delivery Pan-India",
    postcode: "All Pin Codes",
    phone: "hello@bazzaro.com",
    hours: "Online 24/7",
  },
];

export function getLocation(slug: string) {
  return locations.find((l) => l.slug === slug);
}
