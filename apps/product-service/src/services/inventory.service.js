import {prisma} from "../config/prisma.js";
import { getApprovedSeller } from "./seller.service.js";

export const updateProductStock = async (userId, productId, stock) => {
   
    const seller = await getApprovedSeller(userId);

    
    const result = await prisma.product.updateMany({
        where: {
            id: productId,
            sellerId: seller.id,
            source: "SELLER"
        },
        data: {
            stock
        }
    });

    if (result.count === 0) {
        const error = new Error("Product not found");
        error.statusCode = 404;
        throw error;
    }

    return prisma.product.findUnique({
        where: { id: productId },
        select: {
            id: true,
            name: true,
            stock: true,
            status: true
        }
    });
};

export const getProductStock = async (productId) => {
    const product = await prisma.product.findFirst({
        where: {
            id: productId,
            status: "ACTIVE"
        },
        select: {
            id: true,
            name: true,
            stock: true
        }
    });

    if (!product) {
        const error = new Error("Product not found");
        error.statusCode = 404;
        throw error;
    }

    return {
        ...product,
        inStock: product.stock > 0
    };
};

export const reserveProductStock = async (productId, quantity) => {
    const result = await prisma.product.updateMany({
        where: {
            id: productId,
            status: "ACTIVE",
            stock: {
                gte: quantity
            }
        },
        data: {
            stock: {
                decrement: quantity
            }
        }
    });

    if (result.count === 0) {
        const error = new Error(
            "Product unavailable or insufficient stock"
        );
        error.statusCode = 409;
        throw error;
    }

    return {
        productId,
        reservedQuantity: quantity
    };
};

export const releaseProductStock = async (productId, quantity) => {
    const result = await prisma.product.updateMany({
        where: {
            id: productId
        },
        data: {
            stock: {
                increment: quantity
            }
        }
    });

    if (result.count === 0) {
        const error = new Error("Product not found");
        error.statusCode = 404;
        throw error;
    }

    return {
        productId,
        releasedQuantity: quantity
    };
};