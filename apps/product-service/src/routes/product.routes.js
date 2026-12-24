import {Router} from "express"
import internalAuthMiddleware from "../middleware/internal-auth.middleware.js";
import { createProductSchema, productQuerySchema, updateProductSchema } from "../validators/product.validator.js";
import { createProductcontroller, deleteProductController, getProductByIdController, getProductsController, getSellerProductsController, updateProductController } from "../controllers/product.controller.js";
import { validate, validateQuery } from "../middleware/validate.middleware.js";


const ProductRouter = Router();

ProductRouter.post("/", 
    internalAuthMiddleware, 
    validate(createProductSchema), 
    createProductcontroller
);

ProductRouter.get("/",
    validateQuery(productQuerySchema),
    getProductsController
)

ProductRouter.get(
    "/:productId",
    getProductByIdController
)

ProductRouter.patch(
    "/:productId",
    internalAuthMiddleware,
    validate(updateProductSchema),
    updateProductController
)

ProductRouter.delete(
    "/:productId",
    internalAuthMiddleware,
    deleteProductController
)

// these routes are left to connect to the api-gateway

ProductRouter.get(
    "/seller/me",
    internalAuthMiddleware,
    getSellerProductsController
)


export default ProductRouter

