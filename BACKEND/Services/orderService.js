import order from "../Models/ordersModel.js";
import products from "../Models/productsModel.js";
import { ApiError } from "../Utils/apiError.js";

export const getOrders = async (user) => {
  return await order.find({ user: user._id });
};
export const createOrder = async (body, user) => {
  const items = await Promise.all(
    body.items.map(async (it) => {
      const product = await products.findById(it.product);
      if (!product) {
        throw new ApiError("Product not found", 404);
      }
      if (product.stock < it.quantity) {
        throw new ApiError(`Insufficient stock for ${product.name}`, 400);
      }
      return {
        product: product._id,
        quantity: it.quantity,
        price: product.price,
        subtotal: product.price * it.quantity,
      };
    }),
  );
  const totalAmount = items.reduce((total, item) => total + item.subtotal, 0);
  for (const item of items) {
    const result = await products.updateOne(
      {
        _id: item.product,
        user: user._id,
        stock: { $gte: item.quantity },
      },
      {
        $inc: { stock: -item.quantity },
      },
    );

    if (result.modifiedCount !== 1) {
      throw new ApiError("Insufficient stock or product unavailable", 400);
    }
  }
  return await order.create({ ...body, totalAmount, items, user: user._id });
};
