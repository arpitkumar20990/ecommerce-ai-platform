import {CART_SERVICE_URL, SERVICE_SECRET} from "../config/env.js"

const getHeaders = (userId) => ({
     "Content-Type": "application/json",
    "x-internal-service-secret": SERVICE_SECRET,
    "x-authenticated-user-id": userId
}) 

export const getUserCart = async(userId)=>{
    const response = await fetch(
        `${CART_SERVICE_URL}/api/cart`,
        {
            method : "GET",
            headers : getHeaders(userId),
            signal : AbortSignal.timeout(5000)
        }
    )

    const result = await response.json()

    if(!response.ok){
        const error = new Error(
            result.message || "Unable to fetch cart"
        )
        error.statusCode = response.status;
        throw error
    }

    return result.data
}

export const clearUserCart = async(userId)=>{
    const response = await fetch(
        `${CART_SERVICE_URL}/api/cart`,
        {
            method : "DELETE",
            headers : getHeaders(userId),
            signal : AbortSignal.timeout(5000)
        }
    )

    const result = await response.json();

    if(!response.ok){
        const error = new Error(
            result.message || "Unable to clear cart"
        )
        error.statusCode = response.status
        throw error

    }
    return result
}