import "dotenv/config";

export const PORT = process.env.PORT || 5005;
export const SERVICE_SECRET = process.env.SERVICE_SECRET;

export const DATABASE_URL = process.env.DATABASE_URL;

export const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || "http://localhost:5004";

