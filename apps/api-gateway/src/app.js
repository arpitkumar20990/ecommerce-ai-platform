import express from 'express'
import cors from 'cors'
import errorMiddleware from './middleware/error.middleware.js';
import notFoundMiddleware from './middleware/notFound.middleware.js';
import loggerMiddleware from './middleware/logger.middleware.js';
import requestIdMiddleware from './middleware/requestId.middleware.js';
import authRouter from './routes/auth.routes.js';
import userRouter from './routes/user.routes.js';
import sellerRouter from './routes/seller.routes.js';
import productRouter from './routes/product.routes.js';
import cartRouter from './routes/cart.routes.js';
import orderRouter from './routes/order.routes.js';
import inventoryRouter from './routes/inventory.routes.js';


const app = express();

app.use(requestIdMiddleware)
app.use(loggerMiddleware)

app.use(cors({
    origin : process.env.FRONTEND_URL || "http://localhost:5173",
    credentials : true,
}))
app.use(express.json());

app.get("/health", (req,res)=>{
    res.status(200).json({
        success : "true",
        service : "auth-service",
        message : "Anvaya api Service is healthy"
    })
})

app.use("/api/auth", authRouter)
app.use("/api/users", userRouter)
app.use("/api/sellers", sellerRouter)
app.use("/api/products", productRouter)
app.use("/api/inventory", inventoryRouter)
app.use("/api/cart", cartRouter)
app.use("/api/orders", orderRouter)



app.use(notFoundMiddleware)
app.use(errorMiddleware)

export default app;