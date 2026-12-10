import { MOCK_LISTINGS } from "@/lib/mock";
import ListingCard from "@/components/ListingCard";

export default function FavoritesPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">รายการโปรด</h1>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {MOCK_LISTINGS.slice(0, 2).map((l) => <ListingCard key={l.id} listing={l} />)}
      </div>
    </div>
  );
}
