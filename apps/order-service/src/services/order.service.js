import prisma from '../config/prisma.js'
import { clearUserCart, getUserCart } from './cart.service.js'
import { getProductDetails, releaseStock, reserveStock } from './product.service.js'
import { randomUUID } from "node:crypto"

export const createOrder = async (userId) => {
    const cart = await getUserCart(userId)

    if (!cart.items || cart.items.length === 0) {
        const error = new Error("Your cart is empty")
        error.statusCode = 400;
        throw error
    }

    const orderId = randomUUID();
    const orderItems = []

    for (const item of cart.items) {
        const product = await getProductDetails(
            userId,
            item.productId
        )

        if (product.status !== "ACTIVE") {
            const error = new Error(
                `${product.name} is unavailable`
            )

            error.statusCode = 409
            throw error
        }

        const price = Number(product.price)

        if (!Number.isFinite(price) || price < 0) {
            throw new Error("invalid product price")
        }

        orderItems.push({
            productId: product.id,
            productName: product.name,
            unitPrice: price,
            quantity: item.quantity,
            subtotal: price * item.quantity
        });
    }

    const subtotal = orderItems.reduce(
        (total, item) => total + item.subtotal,
        0
    )

    const shippingFee = 0
    const totalAmount = subtotal + shippingFee

    const reservedItems = []


    try {
        for (const item of orderItems) {
            await reserveStock(
                userId,
                orderId,
                item.productId,
                item.quantity
            )

            reservedItems.push({
                productId: item.productId
            })
        }

        const order = await prisma.order.create({
            data: {
                id: orderId,
                userId,
                subtotal,
                shippingFee,
                totalAmount,
                status: "PENDING_PAYMENT",
                items: {
                    create: orderItems.map(item => ({
                        productId: item.productId,
                        productName: item.productName,
                        unitPrice: item.unitPrice,
                        quantity: item.quantity,
                        subtotal: item.subtotal
                    }))
                }
            },
            include: {
                items: true
            }
        })

        let cartCleared = true;

        try {
            await clearUserCart(userId)
        } catch (error) {
            cartCleared = false;
        }

        return {
            ...order,
            cartCleared
        }
    } catch (error) {

        for (const item of reservedItems.reverse()) {
            try {
                await releaseStock(
                    userId,
                    orderId,
                    item.productId
                )
            } catch (releaseError) {
                console.error(
                    "Stock release failed:",
                    releaseError.message
                );
            }
        }

        throw error
    }
}

export const getUserOrder = async (userId) => {
    const orders = await prisma.order.findMany({
        where: { userId },
        include: { items: true },
        orderBy: { createdAt: "desc" }
    })

    return orders
}

export const getOrderById = async (userId, orderId) => {
    const order = await prisma.order.findFirst({
        where: {
            id: orderId,
            userId
        },
        include: { items: true }
    })

    return order
}


export const cancelOrder = async (userId, orderId) => {
    const order = await prisma.order.findFirst({
        where: {
            id: orderId,
            userId
        },
        include: {
            items: true
        }
    });

    if (!order) {
        const error = new Error("Order not found");
        error.statusCode = 404;
        throw error;
    }

    if (order.status === "CANCELLED") {
        const error = new Error("Order is already cancelled");
        error.statusCode = 409;
        throw error;
    }

    if (order.status !== "PENDING_PAYMENT") {
        const error = new Error("This order cannot be cancelled");
        error.statusCode = 409;
        throw error;
    }

    // Restore stock for every order item.
    for (const item of order.items) {
        await releaseStock(
            userId,
            order.id,
            item.productId
        );
    }

    const cancelledOrder = await prisma.order.update({
        where: {
            id: order.id
        },
        data: {
            status: "CANCELLED"
        }
    });

    return cancelledOrder;
};