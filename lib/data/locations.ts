import type { StoreLocation } from "@/lib/types";

const locationEnquiries = [
  { slug: "mumbai", city: "Mumbai" },
  { slug: "bengaluru", city: "Bengaluru" },
  { slug: "new-delhi", city: "New Delhi" },
];

export const locations: StoreLocation[] = [
  ...locationEnquiries.map(({ slug, city }) => ({
    slug,
    city,
    country: "India",
    address: "Viewing location and address not currently confirmed.",
    postcode: "",
    phone: "hello@bazzaro.in",
    hours: "Appointment availability and hours require confirmation.",
  })),
  {
    slug: "online-flagship",
    city: "Online store",
    country: "India",
    address: "Browse BAZZARO online. Delivery coverage and timing require confirmation.",
    postcode: "",
    phone: "hello@bazzaro.in",
    hours: "Online checkout temporarily paused.",
  },
];

export function getLocation(slug: string) {
  return locations.find((l) => l.slug === slug);
}
