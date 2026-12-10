const TRANSITIONS: Record<string, string[]> = {
  AWAITING_BUYER_CONFIRMATION: ["CONTACTING", "BUYER_FORFEITED", "CANCELLED", "DISPUTED"],
  CONTACTING: ["IN_PROGRESS", "CANCELLED", "DISPUTED"],
  IN_PROGRESS: ["SELLER_MARKED_COMPLETE", "CANCELLED", "DISPUTED"],
  SELLER_MARKED_COMPLETE: ["COMPLETED", "DISPUTED"],
  COMPLETED: [],
};

export function canTransition(from: string, to: string) {
  return (TRANSITIONS[from] ?? []).includes(to);
}
