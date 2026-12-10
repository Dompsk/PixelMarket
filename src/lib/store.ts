import { MOCK_LISTINGS } from "@/lib/mock";

type Listing = (typeof MOCK_LISTINGS)[number];

const listings: Listing[] = [...MOCK_LISTINGS];
const bids: { listingId: string; bidderId: string; amount: number; requestId: string; createdAt: string }[] = [];

export const store = {
  listings,
  bids,
  getListing(id: string) {
    return listings.find((l) => l.id === id);
  },
  addListing(l: Listing) {
    listings.unshift(l);
    return l;
  },
  addBid(b: (typeof bids)[number]) {
    bids.push(b);
    return b;
  },
};
