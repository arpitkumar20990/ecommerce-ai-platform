import { prisma } from "../config/prisma.js";
import { getApprovedSeller, getSellerByUserId } from "./seller.service.js"


export const createProduct = async(userId , productData) =>{
    const seller = await getApprovedSeller(userId)
    if(!seller || seller.status !== "APPROVED"){
        const error = new Error(
            "Only approved sellers can publish products"     

        )

        error.statusCode = 403;
        throw error
    }

    const product = await prisma.product.create({
        data: {
            sellerId : seller.id,
            name : productData.name,
            description : productData.description,
            price : productData.price,
            stock : productData.stock,
            category: productData.category,
            images : productData.images ?? [],
            source : "SELLER",
            status : "DRAFT"
        }
    })

    return product;
} 


export const getProducts = async (query)=>{
    const {
        page = 1,
        limit = 10,
        category,
        search,
        sort = "newest"
    } = query ;

    const skip = (page-1)*limit

    const where = {
        status : "ACTIVE"
    }

    if(category){
        where.category = {
            equals : category,
            mode : "insensitive"
        };
    }

    if(search){
        where.OR = [
            {
                name : {
                    contains : search,
                    mode : "insensitive"
                }
            },
            {
                description : {
                    contains : search,
                    mode : "insensitive"
                }
            }
        ]
    }

        const orderBy = {
            newest : { createdAt : "desc"},
            price_asc : { price: "asc"},
            price_desc : {price : "desc"}
        };

        const [products, total] = await Promise.all([
            prisma.product.findMany({
                where,
                skip,
                take: limit,
                orderBy : orderBy[sort] || orderBy.newest

            }),
            prisma.product.count({where})
        ]);

        return {
            products,
            pagination :{
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        }
}

export const getProductbyId = async(productId) => {
    const product = await prisma.product.findFirst({
        where : {
            id : productId,
            status : "ACTIVE"
        }
    })

    if(!product){
        const error = new Error("Product not found")
        error.statusCode = 404
        throw error
    }

    return product
}

export const getSellerProducts = async(userId)=>{
    const seller = await getApprovedSeller(userId);
const sellerId = seller.id;
    return prisma.product.findMany({
        where : {
            sellerId
        },
        orderBy : {
            createdAt: "desc"
        }
    })
}

export const updateProduct =async(
    productId,
    userId ,
    updateData,
)=>{
    const seller = await getApprovedSeller(userId);
    const sellerId = seller.id;
    const result = await prisma.product.updateMany({
        where :{
            id : productId,
            sellerId
        },
        data : updateData
    })

    if(result.count === 0){
        const error = new Error("Product not found or access denied");
        error.statusCode = 404
        throw error
    }

    return prisma.product.findUnique({
        where: {
            id : productId
        }
    })
}

export const deleteproduct= async(productId, userId)=>{
    const seller = await getApprovedSeller(userId);
    const sellerId = seller.id;
    const result = await prisma.product.updateMany({
        where : {
            id : productId,
            sellerId
        },
        data :{
            status : "INACTIVE"
        }
    })

    if (result.count === 0 ){
        const error = new Error("Product not found or access denied")
        error.statusCode = 404
        throw error
    }

    return {
        deleted : true, 
        productId
    }
}