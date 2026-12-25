import {z} from 'zod';

export const updateStockSchema = z.object({
    stock : z.number().int().min(0)
}).strict();

export const stockReservationSchema = z.object({
    orderId: z.string().min(1),
    productId: z.string().min(1),
    quantity: z.number().int().positive()
}).strict();

export const stockReleaseSchema = z.object({
    orderId: z.string().min(1),
    productId: z.string().min(1)
}).strict();