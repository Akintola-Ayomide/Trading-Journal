import { z } from "zod"

export const createTradeSchema = z.object({
    asset: z.string().min(1, "Asset is required"),
    entry: z.number().positive("Entry price must be positive"),
    exit: z.number().positive("Exit price must be positive"),
    type: z.enum(["long", "short"]),
    emotion: z.string().optional(),
    notes: z.string().optional(),
})

export const updateTradeSchema = createTradeSchema.partial()
