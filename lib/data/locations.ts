import { StoreLocation } from "@/lib/types";

export const locations: StoreLocation[] = [
  {
    slug: "mumbai",
    city: "Mumbai Private Salon",
    country: "India",
    address: "Kala Ghoda Arts Precinct, Fort, Mumbai",
    postcode: "400001",
    phone: "concierge@bazzaro.com",
    hours: "Mon–Sat 11:00–20:00, Sun 12:00–18:00 (By Appointment)",
  },
  {
    slug: "bengaluru",
    city: "Bengaluru Salon",
    country: "India",
    address: "12th Main Road, Indiranagar, Bengaluru",
    postcode: "560038",
    phone: "concierge@bazzaro.com",
    hours: "Mon–Sat 11:00–20:00, Sun 12:00–18:00",
  },
  {
    slug: "new-delhi",
    city: "New Delhi Atelier Gallery",
    country: "India",
    address: "Hauz Khas Design Precinct, New Delhi",
    postcode: "110016",
    phone: "concierge@bazzaro.com",
    hours: "Mon–Sat 11:00–20:00, Sun 12:00–18:00",
  },
  {
    slug: "online-flagship",
    city: "Global Digital Flagship",
    country: "India & Worldwide",
    address: "Insured Air Express Delivery Pan-India & to 40+ Countries",
    postcode: "All Pincodes",
    phone: "concierge@bazzaro.com",
    hours: "Digital Sanctuary 24/7",
  },
];

export function getLocation(slug: string) {
  return locations.find((l) => l.slug === slug);
}
