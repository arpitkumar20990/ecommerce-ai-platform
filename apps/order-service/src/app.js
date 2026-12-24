
import express from "express";
import cors from "cors";

import orderRoutes from "./routes/order.routes.js";


import requestIdMiddleware from "./middlewares/requestId.middleware.js";
import loggerMiddleware from "../../cart-service/src/middleware/logger.middleware.js";
import notFoundMiddleware from "../../cart-service/src/middleware/notFound.middleware.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

app.use(requestIdMiddleware);
app.use(loggerMiddleware);
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        service: "order-service"
    });
});

app.use("/api/orders", orderRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
