import prisma from '../config/prisma.js'
import { clearUserCart, getUserCart } from './cart.service.js'
import { getProductDetails, releaseStock, reserveStock } from './product.service.js'

export const createOrder = async (userId) =>{
    const cart = await getUserCart(userId)

    if(!cart.items || cart.items.length === 0){
        const error = new Error("Your cart is empty")
        error.statusCode = 400;
        throw error
    }

    const orderItems = []

    for(const item of cart.items){
        const product = await getProductDetails(
            userId,
            item.productId
        )

        if(product.status !== "ACTIVE"){
            const error = new Error(
                `${product.name} is unavailable`
            )

            error.statusCode = 409
            throw error
        }

        const price = Number(product.price)

        if(!Number.isFinite(price) || price < 0){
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
        for(const item of orderItems){
            await reserveStock(
                userId,
                item.productId,
                item.quantity
            )

            reservedItems.push(item)
        }

        const order = await prisma.order.create({
            data : {
                userId,
                subtotal,
                shippingFee,
                totalAmount,
                status : "PENDING_PAYMENT",
                items : {
                    create : orderItems.map(item => ({
                        productId: item.productId,
                        productName : item.productName,
                        unitPrice : item.unitPrice,
                        quantity : item.quantity,
                        subtotal : item.subtotal
                    }))
                }
            },
            include : {
                items : true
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
        
        for(const item of reservedItems.reverse()){
            try {
                await releaseStock(
                    userId,
                    item.productId,
                    item.quantity
                )
            } catch (releaseError) {
                console.error(
                    "Stock release failed:",
                    item.productId,
                    releaseError.message
                );
            }
        }

        throw error
    }
}