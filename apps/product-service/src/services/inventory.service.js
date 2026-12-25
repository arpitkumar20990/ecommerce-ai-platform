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


export const reserveProductStock = async (
  orderId,
  productId,
  quantity
) => {
  return await prisma.$transaction(async (tx) => {

    const existingReservation =
      await tx.inventoryReservation.findUnique({
        where: {
          orderId_productId: {
            orderId,
            productId
          }
        }
      });

    if (existingReservation) {
      if (existingReservation.status === "RESERVED") {
        return existingReservation;
      }

      const error = new Error(
        "Reservation already released or consumed"
      );
      error.statusCode = 409;
      throw error;
    }

    const stockUpdated = await tx.product.updateMany({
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

    if (stockUpdated.count === 0) {
      const error = new Error(
        "Product unavailable or insufficient stock"
      );
      error.statusCode = 409;
      throw error;
    }

    const reservation =
      await tx.inventoryReservation.create({
        data: {
          orderId,
          productId,
          quantity,
          status: "RESERVED"
        }
      });

    return reservation;
  }, {
    maxWait: 10000,
    timeout: 30000
  });
};


export const releaseProductStock = async (
  orderId,
  productId
) => {
  return await prisma.$transaction(async (tx) => {

    // Step 1: Find reservation
    const reservation =
      await tx.inventoryReservation.findUnique({
        where: {
          orderId_productId: {
            orderId,
            productId
          }
        }
      });

    // Step 2: Check reservation exists
    if (!reservation) {
      const error = new Error(
        "Inventory reservation not found"
      );
      error.statusCode = 404;
      throw error;
    }

    // Step 3: Prevent duplicate stock restoration
    if (reservation.status === "RELEASED") {
      return reservation;
    }

    // Step 4: Prevent releasing consumed reservation
    if (reservation.status === "CONSUMED") {
      const error = new Error(
        "Consumed reservation cannot be released"
      );
      error.statusCode = 409;
      throw error;
    }

    // Step 5: Change reservation status
    const updatedReservation =
      await tx.inventoryReservation.updateMany({
        where: {
          id: reservation.id,
          status: "RESERVED"
        },
        data: {
          status: "RELEASED"
        }
      });

    if (updatedReservation.count === 0) {
      const error = new Error(
        "Reservation has already been processed"
      );
      error.statusCode = 409;
      throw error;
    }

    // Step 6: Restore original reserved quantity
    await tx.product.update({
      where: {
        id: productId
      },
      data: {
        stock: {
          increment: reservation.quantity
        }
      }
    });

    return {
      ...reservation,
      status: "RELEASED"
    };
  }, {
    maxWait: 10000,
    timeout: 30000
  });
};