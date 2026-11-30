import { z } from 'zod'

export const createProductSchema = z.object({
    name: z.string()
        .trim()
        .min(3, "Product name must contain atleast 3 characters")
        .max(120),

    description: z.object()
        .trim()
        .max(1200)
        .optional(),

    price: z.number()
        .positive("Price must be greater than zero")
        .finite(),

    stock: z.number()
        .int()
        .min(0),

    category: z.string()
        .trim()
        .min(2)
        .max(80),

    images: z.array(
        z.string().url()
    ).max(10).optional()

}).strict()

export const productQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),

    limit: z.coerce.number().int().min(1).max(50).default(10),

    category: z.string().trim().min(2).max(80).optional(),

    search: z.string().trim().min(1).max(100).optional(),

    sort: z.enum([
        "newest",
        "price_asc",
        "price_desc"
    ]).default("newest")
}).strict();

export const updateProductSchema = createProductSchema
    .omit({ stock: true })
    .partial()
    .refine(
        (data) => Object.keys(data).length > 0,
        {
            message: "At least one field is required"
        }
    )