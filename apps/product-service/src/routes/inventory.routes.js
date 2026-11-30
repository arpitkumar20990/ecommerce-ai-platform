import { Router } from "express";
import { internalAuthMiddleware } from "../middleware/internalAuth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { updateStockSchema } from "../validators/inventory.validator.js";
import {
    updateStockController,
    getStockController
} from "../controllers/inventory.controller.js";

const router = Router();

// Public: Check stock
router.get("/:productId/stock", getStockController);

// Protected: Seller updates stock
router.patch(
    "/:productId/stock",
    internalAuthMiddleware,
    validate(updateStockSchema),
    updateStockController
);

export default router;