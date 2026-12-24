import "dotenv/config";

export const PORT = process.env.PORT || 5006;

export const SERVICE_SECRET = process.env.SERVICE_SECRET;

export const CART_SERVICE_URL = process.env.CART_SERVICE_URL || "http://localhost:5005";

export const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || "http://localhost:5004";