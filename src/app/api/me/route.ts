import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    id: "me",
    displayName: "Demo User",
    robloxName: null,
    score: { reliability: 100, reputation: 0, total: 100 },
    status: "ACTIVE",
  });
}
