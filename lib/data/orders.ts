export type OrderStatus = "processing" | "shipped" | "delivered";

export interface OrderItem {
  slug: string;
  name: string;
  price: number;
  currency: string;
  qty: number;
  size?: string;
  color?: string;
}

export interface Order {
  id: string;
  placedAt: string;
  status: OrderStatus;
  total: number;
  currency: string;
  items: OrderItem[];
  trackingNumber?: string;
  eta?: string;
  paymentMethod?: "online" | "cod";
  discount?: number;
  serverConfirmed?: boolean;
}

export const mockOrders: Order[] = [
  {
    id: "BAZ-2026-0042",
    placedAt: "2026-07-21",
    status: "delivered",
    total: 1200,
    currency: "INR",
    items: [
      {
        slug: "botanical-blush-tote",
        name: "Botanical Canvas Tote",
        price: 600,
        currency: "INR",
        qty: 1,
        color: "Ecru / Blush Floral",
      },
      {
        slug: "rosa-floral-tote",
        name: "Rosa Floral Tote",
        price: 600,
        currency: "INR",
        qty: 1,
        color: "Ecru / Rosa Vintage",
      },
    ],
    eta: "Delivered 2026-07-28",
  },
  {
    id: "BAZ-2026-0038",
    placedAt: "2026-07-14",
    status: "delivered",
    total: 600,
    currency: "INR",
    items: [
      {
        slug: "penguin-parade-tote",
        name: "Penguin Parade Tote",
        price: 600,
        currency: "INR",
        qty: 1,
        color: "Ecru / Penguin Monochrome",
      },
    ],
    eta: "Delivered 2026-07-20",
  },
  {
    id: "BAZ-2026-0031",
    placedAt: "2026-07-02",
    status: "delivered",
    total: 600,
    currency: "INR",
    items: [
      {
        slug: "anime-art-tote",
        name: "Anime Art Tote",
        price: 600,
        currency: "INR",
        qty: 1,
        color: "Ecru / Anime Ink",
      },
    ],
    eta: "Delivered 2026-07-08",
  },
];
