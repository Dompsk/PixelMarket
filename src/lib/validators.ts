import { z } from "zod";

export const CreateListingSchema = z.object({
  type: z.enum(["FIXED", "AUCTION"]),
  title: z.string().min(3).max(80),
  description: z.string().max(2000).optional().default(""),
  category: z.string().min(1),
  quantity: z.number().int().positive(),
  currencyLabel: z.string().min(1).max(20),
  price: z.number().int().nonnegative().optional().default(0),
  startingPrice: z.number().int().positive().optional(),
  buyNowPrice: z.number().int().positive().optional(),
  minIncrement: z.number().int().positive().optional().default(1),
  endsAt: z.string().datetime().optional(),
});

export const BidSchema = z.object({
  amount: z.number().int().positive(),
  requestId: z.string().min(8),
});
