import 'dotenv/config'

export const PORT = process.env.PORT || 5004
export const SERVICE_SECRET = process.env.SERVICE_SECRET
export const SELLER_SERVICE_URL = process.env.SELLER_SERVICE_URL || "http://localhost:5003"