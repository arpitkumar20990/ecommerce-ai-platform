import { addItemToCart, clearCart, getUserCart, removeCartItem, updateCartItem } from "../services/cart.service.js"


export const addItemController = async (req, res, next)=>{
    try {
        const item = await addItemToCart(
            req.user.id,
            req.validatedBody.productId,
            req.validatedBody.quantity
        )

        return res.status(201).json({
            success : true,
            message : "Product added to cart",
            data : item
        })
    } catch (error) {
        next(error)
    }
}

export const getCartController = async(req, res, next)=>{
    try {
        const cart = await getUserCart(req.user.id);

        return res.status(200).json({
            success : true,
            data : cart
        })
    } catch (error) {
        next(error)
    }
} 

export const updateItemController = async(req, res, next)=>{
    try {
        const item = await updateCartItem(
            req.user.id,
            req.params.productId,
            req.validatedBody.quantity
        )

        return res.status(200).json({
            success : true,
            message : "Cart quantity updated",
            data : item
        })
    } catch (error) {
        next(error)
    }
}

export const removeItemController = async (req, res, next) => {
    try {
        await removeCartItem(req.user.id, req.params.productId);

        return res.status(200).json({
            success: true,
            message: "Product removed from cart"
        });
    } catch (error) {
        next(error);
    }
};

export const clearCartController = async (req, res, next) => {
    try {
        await clearCart(req.user.id);

        return res.status(200).json({
            success: true,
            message: "Cart cleared successfully"
        });
    } catch (error) {
        next(error);
    }
};