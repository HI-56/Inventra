import { ApiError } from "../Utils/apiError.js";
import { getOrders, createOrder } from "../Services/orderService.js";

export const getAllOrders = async (req, res, next) => {
  try {
    const allOrders = await getOrders(req.user);
    return res.status(200).json({
      success: true,
      msg: "Orders retrieved successfully",
      data: allOrders,
    });
  } catch (err) {
    return next(new ApiError("failed to retrieve Orders", 500));
  }
};

export const createNewOrder = async (req, res, next) => {
  try {
    const newOrder = await createOrder(req.body, req.user);
    return res.status(201).json({
      success: true,
      msg: "Order created successfully",
      data: newOrder,
    });
  } catch (err) {
    console.log(err);
    if (err instanceof ApiError) {
      return next(err);
    } else {
      return next(new ApiError("failed to Create new Order", 500));
    }
  }
};
