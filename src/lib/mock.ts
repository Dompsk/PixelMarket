export type ListingType = "FIXED" | "AUCTION";
export type ListingStatus = "ACTIVE" | "SOLD_PENDING" | "EXPIRED" | "CANCELLED";

export interface Listing {
  id: string;
  title: string;
  description: string;
  category: string;
  type: ListingType;
  price: number;
  currency: string;
  startingPrice?: number;
  currentPrice?: number;
  buyNowPrice?: number;
  minIncrement?: number;
  endsAt?: string;
  quantity: number;
  seller: { id: string; name: string; score: number };
  image: string;
  rarity: "Common" | "Rare" | "Epic" | "Legendary";
  status: ListingStatus;
  bids: number;
}

export const CATEGORIES = ["อาวุธ", "ชุด", "ปีก", "เอฟเฟกต์", "ไอเทม", "อื่นๆ"];

export const MOCK_LISTINGS: Listing[] = [
  {
    id: "1",
    title: "ดาบแสงดาว (Starlight Blade)",
    description: "ดาบหายาก ระดับ Legendary แสงสีม่วง-ทอง",
    category: "อาวุธ",
    type: "AUCTION",
    price: 0,
    currency: "Pixx",
    startingPrice: 50,
    currentPrice: 120,
    buyNowPrice: 300,
    minIncrement: 5,
    endsAt: new Date(Date.now() + 1000 * 60 * 12).toISOString(),
    quantity: 1,
    seller: { id: "u1", name: "StarSeeker", score: 128 },
    image: "/item-legendary.svg",
    rarity: "Legendary",
    status: "ACTIVE",
    bids: 7,
  },
  {
    id: "2",
    title: "ชุดนักเวทเงา",
    description: "ชุดระดับ Epic พร้อมเอฟเฟกต์",
    category: "ชุด",
    type: "FIXED",
    price: 85,
    currency: "Pixx",
    quantity: 1,
    seller: { id: "u2", name: "NightMage", score: 95 },
    image: "/item-epic.svg",
    rarity: "Epic",
    status: "ACTIVE",
    bids: 0,
  },
  {
    id: "3",
    title: "ปีกดาวยักษ์",
    description: "ปีกระดับ Rare บินได้",
    category: "ปีก",
    type: "AUCTION",
    price: 0,
    currency: "Pixx",
    startingPrice: 30,
    currentPrice: 45,
    minIncrement: 3,
    endsAt: new Date(Date.now() + 1000 * 60 * 45).toISOString(),
    quantity: 1,
    seller: { id: "u3", name: "SkyRider", score: 110 },
    image: "/item-rare.svg",
    rarity: "Rare",
    status: "ACTIVE",
    bids: 3,
  },
  {
    id: "4",
    title: "เอฟเฟกต์ระเบิดดาว",
    description: "เอฟเฟกต์ระดับ Common",
    category: "เอฟเฟกต์",
    type: "FIXED",
    price: 12,
    currency: "Pixx",
    quantity: 5,
    seller: { id: "u4", name: "Sparky", score: 80 },
    image: "/item-common.svg",
    rarity: "Common",
    status: "ACTIVE",
    bids: 0,
  },
];
