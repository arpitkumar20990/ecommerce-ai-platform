import { createProduct, deleteproduct, getProductbyId, getProducts, getSellerProducts, updateProduct } from "../services/product.service.js"


export const createProductcontroller = async(req, res, next)=>{
    try {
        const product = await createProduct(
            req.user.id,
            req.validatedBody
        );

        return res.status(201).json({
            success : true,
            message : "Product created successfully",
            product
        })
    } catch (error) {
        next(error)
    }
}

export const getProductsController = async(req,res,next)=>{
    try {
        const result =await getProducts(req.validatedQuery);

        res.status(200).json({
            success : true,
            ...result
        })
    } catch (error) {
        next(error);
    }
}

export const getProductByIdController = async(req,res,next)=>{

    try {
        const product = await getProductbyId(req.params.productId);

    res.status(200).json({
        success : true,
        product
    })
    } catch (error) {
        next(error)
    }    
}

export const getSellerProductsController = async(req, res, next)=>{
    try {
        const products = await getSellerProducts(req.user.id);

        res.status(200).json({
            success : true,
            products
        })
    } catch (error) {
        next(error);
    }
}

export const updateProductController = async(req, res, next)=>{
    try {
        const product = await updateProduct(
            req.params.productId,
            req.user.sellerId,
            req.validatedBody
        )

        res.status(200).json({
            success: true,
            message : "Product updated Successfully",
            product
        })
    } catch (error) {
        next(error)
    }
}

export const deleteProductController = async(req, res, next)=>{
    try {
        const result = await deleteproduct(
            req.params.productId,
            req.user.sellerId
        )

        res.status(200).json({
            success : true,
            message : "Product deactivated successfully",
            ...result
        })
    } catch (error) {
        next(error)
    }
}

