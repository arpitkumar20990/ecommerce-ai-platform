import "dotenv/config"
import express from 'express'
import cors from 'cors'
import cartRoutes from "./routes/cart.route.js" 
import requestIdMiddleware from "./middleware/requestId.middleware.js"
import loggerMiddleware from "./middleware/logger.middleware.js"
import notFoundMiddleware from "./middleware/notFound.middleware.js"
import errorMiddleware from "./middleware/error.middleware.js"

const app = express()

app.use(requestIdMiddleware)
app.use(loggerMiddleware)

app.use(cors({
    origin : process.env.FRONTEND_URL || "http://localhost:5173",
    credentials : true
}))
app.use(express.json());

app.get('/health',(req, res)=>{
    res.status(200).json({
        success : true,
        service : "cart-service",
        message : "Anvaya cart service is healthy"
    })
})

app.use("/api/cart",cartRoutes)

app.use(notFoundMiddleware)
app.use(errorMiddleware)
export default app;