
import { Router } from "express";


import {
    createOrderController
} from "../controllers/order.controller.js";
import internalAuthMiddleware from "../middlewares/internal-auth.middleware.js";

const router = Router();

router.post(
    "/",
    internalAuthMiddleware,
    createOrderController
);

export default router;
