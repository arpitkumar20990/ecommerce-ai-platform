import {
    updateProductStock,
    getProductStock,
    releaseProductStock,
    reserveProductStock
} from "../services/inventory.service.js";

export const updateStockController = async (req, res, next) => {
    try {
        const product = await updateProductStock(
            req.user.id,
            req.params.productId,
            req.validatedBody.stock
        );

        return res.status(200).json({
            success: true,
            message: "Product stock updated successfully",
            data: product
        });
    } catch (error) {
        next(error);
    }
};

export const getStockController = async (req, res, next) => {
    try {
        const stock = await getProductStock(req.params.productId);

        return res.status(200).json({
            success: true,
            data: stock
        });
    } catch (error) {
        next(error);
    }
};



export const reserveStockController = async (req, res, next) => {
    try {
        const { orderId, productId, quantity } = req.validatedBody;

        const result = await reserveProductStock(
            orderId,
            productId,
            quantity
        );

        return res.status(200).json({
            success: true,
            message: "Stock reserved successfully",
            data: result
        });
    } catch (error) {
        next(error);
    }
};

export const releaseStockController = async (req, res, next) => {
    try {
        const { orderId, productId } = req.validatedBody;

        const result = await releaseProductStock(
            orderId,
            productId
        );

        return res.status(200).json({
            success: true,
            message: "Stock released successfully",
            data: result
        });
    } catch (error) {
        next(error);
    }
};