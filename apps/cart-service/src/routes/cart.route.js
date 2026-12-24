import { Router } from "express";

import  internalAuthMiddleware  from "../middleware/internal-auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
    addToCartSchema,
    updateCartItemSchema
} from "../validators/cart.validator.js";

import {
    addItemController,
    getCartController,
    updateItemController,
    removeItemController,
    clearCartController
} from "../controllers/cart.controller.js";

const router = Router();

// All cart routes require authenticated user
router.use(internalAuthMiddleware);

router.get("/", getCartController);

router.post(
    "/items",
    validate(addToCartSchema),
    addItemController
);

router.patch(
    "/items/:productId",
    validate(updateCartItemSchema),
    updateItemController
);

router.delete(
    "/items/:productId",
    removeItemController
);

router.delete("/", clearCartController);

export default router;