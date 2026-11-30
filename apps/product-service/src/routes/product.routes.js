import {Router} from "express"
import internalAuthMiddleware from "../middleware/internal-auth.middleware";
import { validate } from "zod";
import { createProductSchema, productQuerySchema, updateProductSchema } from "../validators/product.validator";
import { createProductcontroller, deleteProductController, getProductByIdController, getProductsController, getSellerProductsController, updateProductController } from "../controllers/product.controller";
import { validateQuery } from "../middleware/validate.middleware";


const ProductRouter = Router();

ProductRouter.post("/", 
    internalAuthMiddleware, 
    validate(createProductSchema), createProductcontroller
);

ProductRouter.get(
    "/",
    validateQuery(productQuerySchema),
    getProductsController
)

ProductRouter.get(
    "/:productId",
    getProductByIdController
)

ProductRouter.get(
    "/seller/me",
    internalAuthMiddleware,
    getSellerProductsController
)

ProductRouter.patch(
    ":/productId",
    internalAuthMiddleware,
    validate(updateProductSchema),
    updateProductController
)

ProductRouter.delete(
    "/:productId",
    internalAuthMiddleware,
    deleteProductController
)
export default ProductRouter

