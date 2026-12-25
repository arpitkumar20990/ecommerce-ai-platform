
import {
    PRODUCT_SERVICE_URL,
    SERVICE_SECRET
} from "../config/env.js";

const getHeaders = (userId) => ({
    "Content-Type": "application/json",
    "x-internal-service-secret": SERVICE_SECRET,
    "x-authenticated-user-id": userId
});


export const getProductDetails = async (userId, productId) => {
    const response = await fetch(
        `${PRODUCT_SERVICE_URL}/api/products/${productId}`,
        {
            method: "GET",
            signal: AbortSignal.timeout(5000)
        }
    );

    const result = await response.json();

    if (!response.ok) {
        const error = new Error(
            result.message || "Product not found"
        );
        error.statusCode = response.status;
        throw error;
    }

    return result.product;
};


export const reserveStock = async (userId, orderId, productId, quantity) => {
    const response = await fetch(
        `${PRODUCT_SERVICE_URL}/api/inventory/reserve`,
        {
            method: "POST",
            headers: getHeaders(userId),
            body: JSON.stringify({ orderId, productId, quantity }),
            signal: AbortSignal.timeout(15000)
        }
    );

    const result = await response.json();

    if (!response.ok) {
        const error = new Error(
            result.message || "Unable to reserve stock"
        );
        error.statusCode = response.status;
        throw error;
    }

    return result.data;
};


export const releaseStock = async (userId, orderId, productId) => {
    const response = await fetch(
        `${PRODUCT_SERVICE_URL}/api/inventory/release`,
        {
            method: "POST",
            headers: getHeaders(userId),
            body: JSON.stringify({orderId,productId}),
            signal: AbortSignal.timeout(15000)
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || "Unable to release stock"
        );
    }

    return result.data;
};
