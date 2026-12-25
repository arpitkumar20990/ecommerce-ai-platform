import { Router } from "express";

import {
    cancelOrderController,
    createOrderController,
    getOrderDetails,
    getOrderHistory
} from "../controllers/order.controller.js";
import internalAuthMiddleware from "../middlewares/internal-auth.middleware.js";

const router = Router();

router.post("/",
    internalAuthMiddleware,
    createOrderController
);

router.get("/",
    internalAuthMiddleware,
    getOrderHistory
)

router.get("/:orderId",
    internalAuthMiddleware,
    getOrderDetails
)

router.patch("/:orderId/cancel",
    internalAuthMiddleware,
    cancelOrderController
)
export default router;
