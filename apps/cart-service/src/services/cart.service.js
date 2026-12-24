import prisma from "../config/prisma.js"
import { getProductDetails } from "./product.service.js"

const getOrCreateCart = async (userId)=>{
    return prisma.cart.upsert({
        where : {userId},
        create: {userId},
        update : {} 

    })
}

export const addItemToCart = async(userId, productId, quantity) =>{
    const product = await getProductDetails(productId);

    if(product.status !== "ACTIVE"){
        throw new Error("Product is not available")
    }

    if(product.stock < quantity){
        throw new Error("Insufficient product stock")
    }

    const cart = await getOrCreateCart(userId);

    const exisitingItem = await prisma.cartItem.findUnique({
        where : { 
            cartId_productId : {
                cartId : cart.id,
                productId
            }
        }
    }) 

    const newQuantity = (exisitingItem?.quantity || 0)+ quantity

    if(newQuantity > product.stock){
        throw new Error("Requested quantity exceeds available stock")
    }

    return prisma.cartItem.upsert({
        where : {
            cartId_productId : {
                cartId : cart.id,
                productId
            }
        },
        create : {
            cartId : cart.id,
            productId,
            quantity
        },
        update : {
            quantity : newQuantity
        }
    })
}

export const updateCartItem = async(userId, productId, quantity) =>{
    const cart = await getOrCreateCart(userId);

    const product = await getProductDetails(productId);

    if(product.status !== "ACTIVE" || quantity > product.stock){
        throw new Error("Requested quantity is not available")
    }

    const result = await prisma.cartItem.updateMany({
        where : {
            cartId : cart.id,
            productId
        },
        data : {quantity}
    })

    if(result.count === 0){
        const error = new Error("Cart item not found")
        error.statusCode = 404;
        throw error
    }

    return prisma.cartItem.findUnique({
        where : {
            cartId_productId :{
                cartId : cart.id,
                productId
            }
        }
    })
}

export const removeCartItem = async (userId, productId) =>{
    const cart = await getOrCreateCart(userId)

    const result = await prisma.cartItem.deleteMany({
        where : {
            cartId : cart.id,
            productId
        }
    })

    if(result.count === 0){
        const error = new Error("Cart item not found");
        error.statusCode = 404;
        throw error
    }
}

export const clearCart = async(userId) => {
    const cart = await getOrCreateCart(userId)

    await prisma.cartItem.deleteMany({
        where : {
            cartId : cart.id
        }
    })
}

export const getUserCart = async (userId) =>{
    const cart = await getOrCreateCart(userId)

    const items = await prisma.cartItem.findMany({
        where : { cartId : cart.id},
        orderBy : {createdAt : "asc"}
    })

    const cartItems = await Promise.all(
        items.map(async (item)=>{
            try {
                const product = await getProductDetails(item.productId)

                return {
                    productId: item.productId,
                    name: product.name,
                    price: Number(product.price),
                    quantity: item.quantity,
                    stock: product.stock,
                    available:
                        product.status === "ACTIVE" &&
                        product.stock >= item.quantity,
                    subtotal: Number(product.price) * item.quantity
                };
            } catch {
                return {
                    productId: item.productId,
                    quantity: item.quantity,
                    available: false,
                    message: "Product is currently unavailable"
                };
            }
        })
    )

    const totalItems = cartItems.reduce(
        (total, item)=> total + item.quantity, 0
    )

    const totalAmount = cartItems.reduce(
        (total, item) => total + (item.subtotal || 0), 0
    )

    return {
        cartId : cart.id,
        items : cartItems,
        totalItems,
        totalAmount
    }
}