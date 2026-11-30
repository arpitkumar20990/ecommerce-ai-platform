import express from "express"
import { AUTH_SERVICE_URL, PRODUCT_SERVICE_URL, SERVICE_SECRET } from "../config/env";

const productRouter = express.Router();

productRouter.post("/apply", async (req, res, next) => {

    try {
        const authResponse = await fetch(
            `${AUTH_SERVICE_URL}/api/auth/me`,
            {
                method: "GET",
                headers: {
                    cookie: req.headers.cookie || "",
                    "x-request-id": req.requestId
                }
            }
        )

        const authData = await authResponse.json();
        if (!authResponse.ok) {
            return res.status(authResponse.status).json(authData)
        }
        const userId = authData.data?.userId
        if (!userId) {
            return res.status(502).json({
                success: false,
                message: "Auth Service did not return a user identity"
            })
        }

        const productResponse = await fetch(
            `${PRODUCT_SERVICE_URL}/api/products`,
            {
                method: "POST",
                headers: {
                    "Content-Type":"application/json",
                    "x-internal-service-secret":SERVICE_SECRET,
                    "x-authenticated-user-id": userId,
                    "x-request-id": req.requestId || ""
                },
                body : JSON.stringify(req.body)
            }
        );


     
        const data = await productResponse.json();
        return res.status(productResponse.status).json(data);
        

    } catch (error) {
        next(error);
    }
})

productRouter.patch("/:productId/stock", async (req, res, next) => {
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

        const response = await fetch(
            `${PRODUCT_SERVICE_URL}/api/inventory/${req.params.productId}/stock`,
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

        const data = await response.json();
        return res.status(response.status).json(data);

    } catch (error) {
        next(error);
    }
});

productRouter.get("/:productId/stock", async (req, res, next) => {
    try {
        const response = await fetch(
            `${PRODUCT_SERVICE_URL}/api/inventory/${req.params.productId}/stock`
        );

        const data = await response.json();
        return res.status(response.status).json(data);

    } catch (error) {
        next(error);
    }
});


export default productRouter