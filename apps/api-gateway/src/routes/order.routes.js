
import express from "express";

import {
    AUTH_SERVICE_URL,
    ORDER_SERVICE_URL,
    SERVICE_SECRET
} from "../config/env.js";

const orderRouter = express.Router();

orderRouter.post("/", async (req, res, next) => {
    try {
        const authResponse = await fetch(
            `${AUTH_SERVICE_URL}/api/auth/me`,
            {
                method: "GET",
                headers: {
                    cookie: req.headers.cookie || "",
                    "x-request-id": req.requestId || ""
                }
            }
        );

        const authData = await authResponse.json();

        if (!authResponse.ok) {
            return res.status(authResponse.status).json(authData);
        }

        const userId = authData.data?.userId;

        if (!userId) {
            return res.status(502).json({
                success: false,
                message: "Auth Service did not return a user identity"
            });
        }
        
        const orderResponse = await fetch(
            `${ORDER_SERVICE_URL}/api/orders`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-internal-service-secret": SERVICE_SECRET,
                    "x-authenticated-user-id": userId,
                    "x-request-id": req.requestId || ""
                },
                body: JSON.stringify(req.body)
            }
        );

        const data = await orderResponse.text();

        res.status(orderResponse.status);

        if (orderResponse.headers.get("content-type")) {
            res.setHeader(
                "content-type",
                orderResponse.headers.get("content-type")
            );
        }

        return res.send(data);

    } catch (error) {
        next(error);
    }
});

orderRouter.get("/", async (req, res, next) => {
    try {
        const authResponse = await fetch(
            `${AUTH_SERVICE_URL}/api/auth/me`,
            {
                method: "GET",
                headers: {
                    cookie: req.headers.cookie || "",
                    "x-request-id": req.requestId || ""
                }
            }
        );

        const authData = await authResponse.json();

        if (!authResponse.ok) {
            return res.status(authResponse.status).json(authData);
        }

        const userId = authData.data?.userId;

        if (!userId) {
            return res.status(502).json({
                success: false,
                message: "Auth Service did not return a user identity"
            });
        }
        
        const orderResponse = await fetch(
            `${ORDER_SERVICE_URL}/api/orders`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "x-internal-service-secret": SERVICE_SECRET,
                    "x-authenticated-user-id": userId,
                    "x-request-id": req.requestId || ""
                },
                body: JSON.stringify(req.body)
            }
        );

        const data = await orderResponse.text();

        res.status(orderResponse.status);

        if (orderResponse.headers.get("content-type")) {
            res.setHeader(
                "content-type",
                orderResponse.headers.get("content-type")
            );
        }

        return res.send(data);

    } catch (error) {
        next(error);
    }
});

orderRouter.get("/:orderId", async (req, res, next) => {
    try {
        const authResponse = await fetch(
            `${AUTH_SERVICE_URL}/api/auth/me`,
            {
                method: "GET",
                headers: {
                    cookie: req.headers.cookie || "",
                    "x-request-id": req.requestId || ""
                }
            }
        );

        const authData = await authResponse.json();

        if (!authResponse.ok) {
            return res.status(authResponse.status).json(authData);
        }

        const userId = authData.data?.userId;

        if (!userId) {
            return res.status(502).json({
                success: false,
                message: "Auth Service did not return a user identity"
            });
        }
        
        const orderResponse = await fetch(
            `${ORDER_SERVICE_URL}/api/orders/${req.params.orderId}`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "x-internal-service-secret": SERVICE_SECRET,
                    "x-authenticated-user-id": userId,
                    "x-request-id": req.requestId || ""
                },
                body: JSON.stringify(req.body)
            }
        );

        const data = await orderResponse.text();

        res.status(orderResponse.status);

        if (orderResponse.headers.get("content-type")) {
            res.setHeader(
                "content-type",
                orderResponse.headers.get("content-type")
            );
        }

        return res.send(data);

    } catch (error) {
        next(error);
    }
});


orderRouter.patch("/:orderId/cancel", async (req, res, next) => {
    try {
        const authResponse = await fetch(
            `${AUTH_SERVICE_URL}/api/auth/me`,
            {
                method: "GET",
                headers: {
                    cookie: req.headers.cookie || "",
                    "x-request-id": req.requestId || ""
                }
            }
        );

        const authData = await authResponse.json();

        if (!authResponse.ok) {
            return res.status(authResponse.status).json(authData);
        }

        const userId = authData.data?.userId;

        if (!userId) {
            return res.status(502).json({
                success: false,
                message: "Auth Service did not return a user identity"
            });
        }
        
        const orderResponse = await fetch(
            `${ORDER_SERVICE_URL}/api/orders/${req.params.orderId}/cancel`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    "x-internal-service-secret": SERVICE_SECRET,
                    "x-authenticated-user-id": userId,
                    "x-request-id": req.requestId || ""
                },
                body: JSON.stringify(req.body)
            }
        );

        const data = await orderResponse.text();

        res.status(orderResponse.status);

        if (orderResponse.headers.get("content-type")) {
            res.setHeader(
                "content-type",
                orderResponse.headers.get("content-type")
            );
        }

        return res.send(data);

    } catch (error) {
        next(error);
    }
});
export default orderRouter;
