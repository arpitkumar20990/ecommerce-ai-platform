import {
    updateProductStock,
    getProductStock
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