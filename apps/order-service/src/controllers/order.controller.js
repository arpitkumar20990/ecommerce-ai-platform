
import { cancelOrder, createOrder, getOrderById, getUserOrder } from "../services/order.service.js";

export const createOrderController = async (req, res, next) => {
    try {
        const order = await createOrder(req.user.id);

        return res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: order
        });

    } catch (error) {
        next(error);
    }
};

export const getOrderHistory = async(req,res,next)=>{
    try {
        const orders = await getUserOrder(req.user.id)

        if(!orders){
            return res.status(404).json({
                success : false,
                message : "No order placed yet",
            })
        }
        
        return res.status(200).json({
            success : true,
            message : "orders fetched successfully",
            data : orders
        })
    } catch (error) {
        next(error)
    }
}

export const getOrderDetails =async(req,res,next)=>{
    try {
        const userId = req.user.id
        const orderId = req.params.orderId

        const order = await getOrderById(userId, orderId)

        if(!order){
            return res.status(404).json({
                success : false,
                message : "orders does not exist",
            })
        }

        return res.status(200).json({
            success : true,
            message : "order detail fetched successfully",
            data : order
        })
    } catch (error) {
        next(error)
    }
}


export const cancelOrderController = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { orderId } = req.params;

    const order = await cancelOrder(userId, orderId);

    return res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
      data: order
    });
  } catch (error) {
    next(error);
  }
};