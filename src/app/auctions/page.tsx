import { MOCK_LISTINGS } from "@/lib/mock";
import ListingCard from "@/components/ListingCard";

export default function AuctionsPage() {
  const auctions = MOCK_LISTINGS.filter((l) => l.type === "AUCTION");
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">ประมูล</h1>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {auctions.map((l) => <ListingCard key={l.id} listing={l} />)}
      </div>
    </div>
  );
}
