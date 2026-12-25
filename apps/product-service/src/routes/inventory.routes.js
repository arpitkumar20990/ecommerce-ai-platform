import { Router } from "express";
import  internalAuthMiddleware  from "../middleware/internal-auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import {
    stockReleaseSchema,
    stockReservationSchema,
    updateStockSchema
} from "../validators/inventory.validator.js";
import {
    updateStockController,
    getStockController,
    reserveStockController,
    releaseStockController
} from "../controllers/inventory.controller.js";

const router = Router();

//ok connected
router.get(
    "/:productId/stock", 
    getStockController);

// ok connected
router.patch(
    "/:productId/stock",
    internalAuthMiddleware,
    validate(updateStockSchema),
    updateStockController
);


// below two are not connected to api-gateway
router.post(
    "/reserve",
    internalAuthMiddleware,
    validate(stockReservationSchema),
    reserveStockController
);

router.post(
    "/release",
    internalAuthMiddleware,
    validate(stockReleaseSchema),
    releaseStockController
);

export default router;