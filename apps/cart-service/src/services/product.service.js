import {PRODUCT_SERVICE_URL} from "../config/env.js"

export const getProductDetails = async(productId)=>{
    const response = await fetch(
        `${PRODUCT_SERVICE_URL}/api/products/${productId}`,
        {
            method : "GET",
            signal : AbortSignal.timeout(5000)
        }
    )

    const result = await response.json();
    
    if(!response.ok){
        const error = new Error(
            result.message || "Unable to fetch product"
        );

        error.statusCode = response.status;
        throw error;
    }
    
    return result.product;
}