import { describe, expect, it } from "vitest";

import {
    stockReleaseSchema,
    stockReservationSchema
} from "./inventory.validator.js";

describe("inventory validators", () => {
    it("accepts a stock release without quantity", () => {
        const result = stockReleaseSchema.safeParse({
            orderId: "order-1",
            productId: "product-1"
        });

        expect(result.success).toBe(true);
    });

    it("still requires quantity for a stock reservation", () => {
        const result = stockReservationSchema.safeParse({
            orderId: "order-1",
            productId: "product-1"
        });

        expect(result.success).toBe(false);
    });
});
