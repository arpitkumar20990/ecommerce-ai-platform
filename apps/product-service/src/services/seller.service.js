import { useId } from "react"
import {SELLER_SERVICE_URL, SERVICE_SECRET} from "../config/env.js"

export const getSellerByUserId = async(userId)=>{
    const response = await fetch(
        `${SELLER_SERVICE_URL}/api/sellers/me`,
        {
            method : "GET",
            headers : {
                "x-internal-service-secret" : SERVICE_SECRET,
                "x-authenticated-user-id" : userId
            },
            signal: AbortSignal.timeout(5000)
        }
    )

    if(!response.ok){
        const error = new Error(
            response.status === 404
            ? "Seller profile not found"
            : "Unable to verify seller"
        )

        error.statusCode = response.status === 404 ? 403 : 503
        throw error 
    }

    const data = await response.json()

    return data.seller;
}

export const getApprovedSeller = async(userId)=>{
    const seller = await getSellerByUserId(userId)

    if(!seller || seller.status != "APPROVED"){
        const error = new Error("Approved seller aaccount required");
        error.statusCode = 403
        throw error
    }

    return seller
}