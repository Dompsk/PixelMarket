import { MOCK_LISTINGS } from "@/lib/mock";

type Listing = (typeof MOCK_LISTINGS)[number];

const listings: Listing[] = [...MOCK_LISTINGS];
const bids: { listingId: string; bidderId: string; amount: number; requestId: string; createdAt: string }[] = [];

type DealStatus = "AWAITING_BUYER_CONFIRMATION" | "CONTACTING" | "IN_PROGRESS" | "SELLER_MARKED_COMPLETE" | "COMPLETED" | "CANCELLED" | "BUYER_FORFEITED" | "DISPUTED" | "EXPIRED";

const deals: any[] = [
  { id: "d1", listingId: "1", buyerId: "me", sellerId: "u1", source: "AUCTION", agreedPrice: 120, status: "AWAITING_BUYER_CONFIRMATION" as DealStatus, confirmationDeadline: new Date(Date.now() + 1000 * 60 * 30).toISOString(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "d2", listingId: "2", buyerId: "me", sellerId: "u2", source: "FIXED", agreedPrice: 85, status: "IN_PROGRESS" as DealStatus, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

const reports: any[] = [
  { id: "r1", reporterId: "u2", targetType: "Listing", targetId: "4", reason: "fake listing", status: "OPEN", createdAt: new Date().toISOString() },
  { id: "r2", reporterId: "u3", targetType: "User", targetId: "u4", reason: "spam", status: "OPEN", createdAt: new Date().toISOString() },
];

const scoreEvents: any[] = [
  { id: "e1", userId: "me", delta: -1, reasonCode: "LATE_CONFIRMATION", relatedDealId: "d1", dedupeKey: "d1:LATE", createdAt: new Date().toISOString() },
  { id: "e2", userId: "me", delta: 5, reasonCode: "REVIEW_RECEIVED", relatedDealId: "d2", dedupeKey: "d2:REVIEW", createdAt: new Date().toISOString() },
];

export const store = {
  listings, bids, deals, reports, scoreEvents,
  getListing(id: string) { return listings.find((l) => l.id === id); },
  addListing(l: Listing) { listings.unshift(l); return l; },
  addBid(b: (typeof bids)[number]) { bids.push(b); return b; },
  getDeal(id: string) { return deals.find((d) => d.id === id); },
  addDeal(d: any) { deals.unshift(d); return d; },
  addScoreEvent(e: any) {
    if (scoreEvents.some((s) => s.dedupeKey === e.dedupeKey)) return null;
    scoreEvents.unshift(e);
    return e;
  },
};
