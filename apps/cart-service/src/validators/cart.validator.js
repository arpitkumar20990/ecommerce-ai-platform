import { z } from "zod";

export const addToCartSchema = z.object({
    productId: z.string().min(1),
    quantity: z.number().int().min(1).max(100)
}).strict();

export const updateCartItemSchema = z.object({
    quantity: z.number().int().min(1).max(100)
}).strict();